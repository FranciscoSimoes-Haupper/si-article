package main

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"

	"si-article/painel/dto"
)

func TestRunQueryPersistsPages(t *testing.T) {
	filter := `title_and_abstract.search:"bank reconciliation",to_publication_date:2026-11-20`
	for name, lastStatus := range map[string]int{
		"completo":   http.StatusOK,
		"incompleto": http.StatusForbidden,
	} {
		t.Run(name, func(t *testing.T) {
			wantSaved, wantIssue := 101, ""
			if lastStatus != http.StatusOK {
				wantSaved, wantIssue = 100, "unauthorized"
			}
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if r.URL.Query().Get("filter") != filter || r.URL.Query().Get("per_page") != "100" {
					t.Error("a consulta tem um filtro ou tamanho de página incorreto")
				}
				if r.Header.Get("Authorization") != "Bearer test-key" {
					t.Error("o servidor devia receber a chave no cabeçalho")
				}

				first, last := 1, 100
				switch r.URL.Query().Get("page") {
				case "1":
				case "2":
					if lastStatus != http.StatusOK {
						w.WriteHeader(lastStatus)
						return
					}
					first, last = 101, 101
				default:
					t.Error("página inesperada")
					w.WriteHeader(http.StatusNotFound)
					return
				}

				page := dto.OpenAlexPage{}
				page.Meta.Count = 101
				for n := first; n <= last; n++ {
					page.Results = append(page.Results, dto.Work{ID: fmt.Sprintf("https://openalex.org/W%d", n)})
				}
				if err := json.NewEncoder(w).Encode(page); err != nil {
					t.Error(err)
				}
			}))
			defer server.Close()

			run := runQuery(context.Background(), server.Client(), server.URL, "test-key", dto.Query{ID: "A", Filter: filter}, 0)
			if run.Total != 101 || run.Saved != wantSaved || run.Issue != wantIssue {
				t.Fatalf("resumo da execução inesperado: %+v", run.Summary)
			}

			folder := t.TempDir()
			if err := saveRun(folder, run); err != nil {
				t.Fatal(err)
			}
			var archived dto.Run
			if err := decodeFile(filepath.Join(folder, run.ID+".json"), &archived); err != nil {
				t.Fatal(err)
			}
			results, err := getResults(archived)
			if err != nil || len(results.Works) != wantSaved {
				t.Fatalf("resultados guardados: %d, erro: %v", len(results.Works), err)
			}
		})
	}
}
