export type QueryID = "A" | "B" | "R";
export type DocumentID = "protocolo" | "consultas" | "piloto" | "modelo-extracao";

export interface Query {
  id: QueryID;
  command: string;
  pilot_count: number;
}

export interface Document {
  id: DocumentID;
  filename: string;
}

export interface Catalog {
  queries: Query[];
  documents: Document[];
  pilot_date: string;
  article_available: boolean;
}

export interface Summary {
  id: string;
  query_id: QueryID;
  started_at: string;
  total: number;
  saved: number;
  issue?: string;
}

export interface Work {
  id: string;
  display_name?: string;
  doi?: string;
  publication_year?: number;
  type?: string;
}

export interface Results extends Summary {
  works: Work[];
}

export interface Pilot {
  run_id: QueryID;
  count: number;
  work_ids_by_relevance: string[];
}

async function request(path: string, options?: RequestInit): Promise<Response> {
  const response = await fetch(path, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? "request_failed");
  }
  return response;
}

export async function getJSON<T>(path: string, options?: RequestInit): Promise<T> {
  return (await request(path, options)).json();
}

export async function getDocument(id: DocumentID, signal: AbortSignal): Promise<string> {
  return (await request(`/api/documents/${id}`, { signal })).text();
}

export function errorCode(error: unknown): string {
  return error instanceof Error ? error.message : "request_failed";
}
