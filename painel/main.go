package main

import (
	"context"
	"encoding/json"
	"errors"
	"flag"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"time"

	"si-article/painel/dto"
)

var runID = regexp.MustCompile("^[A-Z2-7]{26,64}$")

func main() {
	addr := flag.String("addr", "127.0.0.1:4173", "endereço HTTP")
	root := flag.String("root", "..", "raiz do repositório SI Article")
	flag.Parse()
	phase := filepath.Join(*root, "survey", "fase-1")
	data := filepath.Join(*root, "painel", "dados")
	dist := filepath.Join(*root, "painel", "web", "dist")

	catalog, pilot, err := loadCatalog(phase)
	if err != nil {
		log.Fatal(err)
	}
	if err := os.MkdirAll(data, 0o700); err != nil {
		log.Fatal(err)
	}
	if _, err := os.Stat(filepath.Join(dist, "index.html")); err != nil {
		log.Fatal("interface em falta: executar npm run build em painel/web")
	}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/catalog", func(w http.ResponseWriter, r *http.Request) {
		response := catalog
		response.ArticleAvailable = articlePath(*root) != ""
		writeJSON(w, http.StatusOK, response)
	})
	mux.HandleFunc("GET /api/documents/{id}", func(w http.ResponseWriter, r *http.Request) {
		for _, document := range catalog.Documents {
			if document.ID == r.PathValue("id") {
				w.Header().Set("Content-Type", "text/plain; charset=utf-8")
				http.ServeFile(w, r, filepath.Join(phase, document.Filename))
				return
			}
		}
		apiError(w, http.StatusNotFound, "not_found")
	})
	mux.HandleFunc("GET /api/pilot/{id}", func(w http.ResponseWriter, r *http.Request) {
		for _, run := range pilot.Runs {
			if run.ID == r.PathValue("id") {
				writeJSON(w, http.StatusOK, run)
				return
			}
		}
		apiError(w, http.StatusNotFound, "not_found")
	})
	mux.HandleFunc("GET /api/article", func(w http.ResponseWriter, r *http.Request) {
		pdf := articlePath(*root)
		if pdf == "" {
			apiError(w, http.StatusNotFound, "not_found")
			return
		}
		w.Header().Set("Cache-Control", "no-cache")
		http.ServeFile(w, r, pdf)
	})
	mux.HandleFunc("GET /api/runs", func(w http.ResponseWriter, r *http.Request) {
		summaries, err := listRuns(data)
		if err != nil {
			log.Print(err)
			apiError(w, http.StatusInternalServerError, "storage")
			return
		}
		writeJSON(w, http.StatusOK, summaries)
	})
	mux.HandleFunc("GET /api/runs/{id}", func(w http.ResponseWriter, r *http.Request) {
		serveRun(w, r, data)
	})
	mux.HandleFunc("POST /api/runs/{id}", runHandler(catalog.Queries, data, os.Getenv("OPENALEX_API_KEY")))
	mux.Handle("GET /", http.FileServer(http.Dir(dist)))

	server := &http.Server{
		Addr:              *addr,
		Handler:           http.NewCrossOriginProtection().Handler(mux),
		ReadHeaderTimeout: 5 * time.Second,
		IdleTimeout:       time.Minute,
	}
	log.Printf("Painel SI Article em http://%s", *addr)
	log.Fatal(server.ListenAndServe())
}

func articlePath(root string) string {
	for _, path := range []string{
		filepath.Join(root, "output", "pdf", "si-article.pdf"),
		filepath.Join(root, "artigo", "main.pdf"),
	} {
		if info, err := os.Stat(path); err == nil && info.Mode().IsRegular() {
			return path
		}
	}
	return ""
}

func runHandler(queries []dto.Query, folder, apiKey string) http.HandlerFunc {
	client := &http.Client{Timeout: 20 * time.Second}
	active := make(chan struct{}, 1)

	return func(w http.ResponseWriter, r *http.Request) {
		var selected dto.Query
		for _, query := range queries {
			if query.ID == r.PathValue("id") {
				selected = query
				break
			}
		}
		if selected.ID == "" {
			apiError(w, http.StatusNotFound, "not_found")
			return
		}

		select {
		case active <- struct{}{}:
			defer func() { <-active }()
		default:
			apiError(w, http.StatusConflict, "busy")
			return
		}

		ctx, cancel := context.WithTimeout(r.Context(), 4*time.Minute)
		defer cancel()
		run := runQuery(ctx, client, openAlexURL, apiKey, selected, 1100*time.Millisecond)
		if err := saveRun(folder, run); err != nil {
			log.Print(err)
			apiError(w, http.StatusInternalServerError, "storage")
			return
		}
		writeJSON(w, http.StatusCreated, run.Summary)
	}
}

func serveRun(w http.ResponseWriter, r *http.Request, folder string) {
	id := r.PathValue("id")
	if !runID.MatchString(id) {
		apiError(w, http.StatusNotFound, "not_found")
		return
	}
	path := filepath.Join(folder, id+".json")
	if r.URL.Query().Get("download") == "1" {
		w.Header().Set("Content-Disposition", "attachment; filename=si-article-"+id+".json")
		http.ServeFile(w, r, path)
		return
	}

	var run dto.Run
	if err := decodeFile(path, &run); err != nil {
		if errors.Is(err, os.ErrNotExist) {
			apiError(w, http.StatusNotFound, "not_found")
		} else {
			log.Print(err)
			apiError(w, http.StatusInternalServerError, "storage")
		}
		return
	}
	result, err := getResults(run)
	if err != nil {
		log.Print(err)
		apiError(w, http.StatusInternalServerError, "storage")
		return
	}
	writeJSON(w, http.StatusOK, result)
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(value); err != nil {
		log.Print(err)
	}
}

func apiError(w http.ResponseWriter, status int, code string) {
	writeJSON(w, status, map[string]string{"error": code})
}
