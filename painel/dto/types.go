package dto

import (
	"encoding/json"
	"time"

	"si-article/painel/dto/pagination"
)

type Query struct {
	ID         string `json:"id"`
	Filter     string `json:"filter"`
	Command    string `json:"command"`
	PilotCount int    `json:"pilot_count"`
}

type Document struct {
	ID       string `json:"id"`
	Filename string `json:"filename"`
}

type Catalog struct {
	Queries          []Query    `json:"queries"`
	Documents        []Document `json:"documents"`
	ArticleAvailable bool       `json:"article_available"`
	PilotDate        string     `json:"pilot_date"`
}

type Pilot struct {
	Date string     `json:"run_date"`
	Runs []PilotRun `json:"runs"`
}

type PilotRun struct {
	ID    string   `json:"run_id"`
	Count int      `json:"count"`
	IDs   []string `json:"work_ids_by_relevance"`
}

type Work struct {
	ID    string `json:"id"`
	Title string `json:"display_name"`
	DOI   string `json:"doi"`
	Year  int    `json:"publication_year"`
	Type  string `json:"type"`
}

type OpenAlexPage struct {
	Meta    pagination.Meta `json:"meta"`
	Results []Work          `json:"results"`
}

type Summary struct {
	ID        string    `json:"id"`
	QueryID   string    `json:"query_id"`
	StartedAt time.Time `json:"started_at"`
	EndedAt   time.Time `json:"ended_at"`
	Total     int       `json:"total"`
	Saved     int       `json:"saved"`
	Issue     string    `json:"issue,omitempty"`
}

type Run struct {
	Summary
	Source   string            `json:"source"`
	Filter   string            `json:"filter"`
	Sort     string            `json:"sort"`
	PageSize int               `json:"page_size"`
	Pages    []json.RawMessage `json:"pages"`
}

type Results struct {
	Summary
	Works []Work `json:"works"`
}
