package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"strings"

	"si-article/painel/dto"
)

func saveRun(folder string, run dto.Run) error {
	file, err := os.CreateTemp(folder, ".execucao-*")
	if err != nil {
		return fmt.Errorf("criar exportação: %w", err)
	}
	defer os.Remove(file.Name())
	writeErr := json.NewEncoder(file).Encode(run)
	closeErr := file.Close()
	if writeErr != nil {
		return fmt.Errorf("escrever exportação: %w", writeErr)
	}
	if closeErr != nil {
		return fmt.Errorf("fechar exportação: %w", closeErr)
	}
	return os.Rename(file.Name(), filepath.Join(folder, run.ID+".json"))
}

func listRuns(folder string) ([]dto.Summary, error) {
	entries, err := os.ReadDir(folder)
	if err != nil {
		return nil, fmt.Errorf("listar execuções: %w", err)
	}
	summaries := make([]dto.Summary, 0, len(entries))
	for _, entry := range entries {
		if entry.IsDir() || !strings.HasSuffix(entry.Name(), ".json") {
			continue
		}
		var summary dto.Summary
		if err := decodeFile(filepath.Join(folder, entry.Name()), &summary); err != nil {
			return nil, fmt.Errorf("ler execução %s: %w", entry.Name(), err)
		}
		summaries = append(summaries, summary)
	}
	slices.SortFunc(summaries, func(a, b dto.Summary) int {
		return b.StartedAt.Compare(a.StartedAt)
	})
	return summaries, nil
}

func getResults(run dto.Run) (dto.Results, error) {
	results := dto.Results{Summary: run.Summary, Works: make([]dto.Work, 0, run.Saved)}
	seen := make(map[string]struct{}, run.Saved)
	for _, raw := range run.Pages {
		var page dto.OpenAlexPage
		if err := json.Unmarshal(raw, &page); err != nil {
			return results, fmt.Errorf("interpretar página guardada: %w", err)
		}
		for _, work := range page.Results {
			if work.ID == "" {
				continue
			}
			if _, duplicate := seen[work.ID]; !duplicate {
				results.Works = append(results.Works, work)
				seen[work.ID] = struct{}{}
			}
		}
	}
	return results, nil
}

func decodeFile(path string, dest any) error {
	file, err := os.Open(path)
	if err != nil {
		return err
	}
	defer file.Close()
	return json.NewDecoder(file).Decode(dest)
}
