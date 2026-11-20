package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"si-article/painel/dto"
)

var queryBlock = regexp.MustCompile("(?ms)^### ([ABR]) · [^\\n]+\\n\\s*```bash\\n(.*?)\\n```")
var filterLine = regexp.MustCompile("--data-urlencode 'filter=([^']+)'")

func loadCatalog(folder string) (dto.Catalog, dto.Pilot, error) {
	var catalog dto.Catalog
	var pilot dto.Pilot
	for _, id := range []string{"protocolo", "consultas", "piloto", "modelo-extracao"} {
		filename, err := latestDocument(folder, id)
		if err != nil {
			return catalog, pilot, err
		}
		catalog.Documents = append(catalog.Documents, dto.Document{ID: id, Filename: filename})
	}

	pilotPath, err := latestDocument(folder, "piloto-openalex")
	if err != nil {
		return catalog, pilot, err
	}
	raw, err := os.ReadFile(filepath.Join(folder, pilotPath))
	if err != nil {
		return catalog, pilot, fmt.Errorf("ler o registo piloto: %w", err)
	}
	if err := json.Unmarshal(raw, &pilot); err != nil {
		return catalog, pilot, fmt.Errorf("interpretar o registo piloto: %w", err)
	}
	catalog.PilotDate = pilot.Date

	consultas, err := os.ReadFile(filepath.Join(folder, catalog.Documents[1].Filename))
	if err != nil {
		return catalog, pilot, fmt.Errorf("ler as consultas: %w", err)
	}
	for _, block := range queryBlock.FindAllStringSubmatch(string(consultas), -1) {
		filter := filterLine.FindStringSubmatch(block[2])
		if len(filter) != 2 {
			return catalog, pilot, fmt.Errorf("falta o filtro OpenAlex na consulta %s", block[1])
		}
		query := dto.Query{
			ID:      block[1],
			Filter:  filter[1],
			Command: strings.ReplaceAll(block[2], "per_page=200", "per_page=100"),
		}
		for _, run := range pilot.Runs {
			if run.ID == query.ID {
				query.PilotCount = run.Count
			}
		}
		catalog.Queries = append(catalog.Queries, query)
	}
	if len(catalog.Queries) != 3 || catalog.Queries[0].ID != "A" || catalog.Queries[1].ID != "B" || catalog.Queries[2].ID != "R" {
		return catalog, pilot, fmt.Errorf("esperava as consultas OpenAlex A, B e R")
	}
	return catalog, pilot, nil
}

func latestDocument(folder, id string) (string, error) {
	extension := ".md"
	if id == "piloto-openalex" {
		extension = ".json"
	}
	prefix := id + "-v"
	entries, err := os.ReadDir(folder)
	if err != nil {
		return "", fmt.Errorf("listar documentos: %w", err)
	}

	var latest string
	var latestMajor, latestMinor int
	for _, entry := range entries {
		name := entry.Name()
		if entry.IsDir() || !strings.HasPrefix(name, prefix) || !strings.HasSuffix(name, extension) {
			continue
		}
		version := strings.TrimSuffix(strings.TrimPrefix(name, prefix), extension)
		var major, minor int
		if _, err := fmt.Sscanf(version, "%d.%d", &major, &minor); err != nil || fmt.Sprintf("%d.%d", major, minor) != version {
			continue
		}
		if latest == "" || major > latestMajor || (major == latestMajor && minor > latestMinor) {
			latest, latestMajor, latestMinor = name, major, minor
		}
	}
	if latest == "" {
		return "", fmt.Errorf("documento %s em falta", id)
	}
	return latest, nil
}
