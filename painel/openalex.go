package main

import (
	"context"
	"crypto/rand"
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"time"

	"si-article/painel/dto"
)

const (
	openAlexURL = "https://api.openalex.org/works"
	pageSize    = 100
	pagingLimit = 10_000
	maxPageSize = 16 << 20
)

func runQuery(ctx context.Context, client *http.Client, endpoint, apiKey string, query dto.Query, interval time.Duration) dto.Run {
	run := dto.Run{
		Summary: dto.Summary{
			ID:        rand.Text(),
			QueryID:   query.ID,
			StartedAt: time.Now(),
		},
		Source:   endpoint,
		Filter:   query.Filter,
		Sort:     "relevance_score:desc",
		PageSize: pageSize,
		Pages:    []json.RawMessage{},
	}

	seen := make(map[string]struct{})
	for page := 1; page <= pagingLimit/pageSize; page++ {
		raw, payload, issue := fetchPage(ctx, client, endpoint, apiKey, query.Filter, page)
		if issue != "" {
			run.Issue = issue
			break
		}
		run.Pages = append(run.Pages, raw)
		if page == 1 {
			run.Total = payload.Meta.Count
		} else if payload.Meta.Count != run.Total {
			run.Issue = "index_changed"
		}
		for _, work := range payload.Results {
			if work.ID != "" {
				seen[work.ID] = struct{}{}
			}
		}
		if len(payload.Results) < pageSize || page*pageSize >= run.Total {
			break
		}
		if page == pagingLimit/pageSize {
			run.Issue = "paging_limit"
			break
		}
		if !sleep(ctx, interval) {
			run.Issue = "cancelled"
			break
		}
	}

	run.Saved = len(seen)
	if run.Issue == "" && run.Saved != run.Total {
		run.Issue = "index_changed"
	}
	run.EndedAt = time.Now()
	return run
}

func fetchPage(ctx context.Context, client *http.Client, endpoint, apiKey, filter string, page int) (json.RawMessage, dto.OpenAlexPage, string) {
	var payload dto.OpenAlexPage
	values := url.Values{
		"filter":   {filter},
		"page":     {strconv.Itoa(page)},
		"per_page": {strconv.Itoa(pageSize)},
	}
	for attempt := range 3 {
		request, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint+"?"+values.Encode(), nil)
		if err != nil {
			return nil, payload, "upstream"
		}
		if apiKey != "" {
			request.Header.Set("Authorization", "Bearer "+apiKey)
		}
		response, err := client.Do(request)
		if err != nil {
			if ctx.Err() != nil {
				return nil, payload, "cancelled"
			}
			return nil, payload, "upstream"
		}
		status := response.StatusCode
		if status == http.StatusTooManyRequests {
			response.Body.Close()
			delay := time.Duration(2<<attempt) * time.Second
			if seconds, err := strconv.Atoi(response.Header.Get("Retry-After")); err == nil && seconds > 0 {
				delay = time.Duration(seconds) * time.Second
			}
			if attempt == 2 || delay > 15*time.Second {
				return nil, payload, "rate_limited"
			}
			if !sleep(ctx, delay) {
				return nil, payload, "cancelled"
			}
			continue
		}
		if status != http.StatusOK {
			response.Body.Close()
			if status == http.StatusUnauthorized || status == http.StatusForbidden {
				return nil, payload, "unauthorized"
			}
			return nil, payload, "upstream"
		}

		raw, err := io.ReadAll(io.LimitReader(response.Body, maxPageSize+1))
		response.Body.Close()
		if err != nil || len(raw) > maxPageSize || json.Unmarshal(raw, &payload) != nil || payload.Results == nil {
			return nil, payload, "upstream"
		}
		return raw, payload, ""
	}
	return nil, payload, "rate_limited"
}

func sleep(ctx context.Context, duration time.Duration) bool {
	timer := time.NewTimer(duration)
	defer timer.Stop()
	select {
	case <-ctx.Done():
		return false
	case <-timer.C:
		return true
	}
}
