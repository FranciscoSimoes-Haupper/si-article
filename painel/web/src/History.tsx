import { Archive, Download, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { getJSON, type Pilot, type QueryID, type Results, type Summary, type Work } from "./api";
import { Loading } from "./controls";
import {
  dateTime, getTranslationWithParams, issueLabel, number, queryNames, t, type TranslationKey,
} from "./i18n";

export type Selection = { kind: "run"; id: string } | { kind: "pilot"; id: QueryID };

const types: Record<string, TranslationKey> = {
  article: "ArticleType",
  "conference-paper": "ConferencePaper",
  preprint: "Preprint",
  "book-chapter": "BookChapter",
  book: "Book",
  dissertation: "Dissertation",
};

function WorksTable({ works }: { works: Work[] }) {
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const pageSize = 12;
  const term = filter.trim().toLocaleLowerCase("pt-PT");
  const filtered = works.filter(work => [work.display_name, work.doi, work.id].some(
    value => value?.toLocaleLowerCase("pt-PT").includes(term),
  ));
  const start = page * pageSize;
  const end = Math.min(start + pageSize, filtered.length);

  return (
    <div>
      <label className="result-filter">
        <Search size={18} />
        <input type="search" value={filter} aria-label={t("ResultFilter")} placeholder={t("ResultFilter")}
          onChange={event => { setFilter(event.target.value); setPage(0); }} />
      </label>
      {filtered.length === 0 ? <p className="empty-text">{t("NoResults")}</p> : (
        <>
          <div className="table-scroll">
            <table className="works">
              <thead><tr><th scope="col">{t("Title")}</th><th scope="col">{t("Year")}</th><th scope="col">{t("Type")}</th></tr></thead>
              <tbody>
                {filtered.slice(start, end).map(work => {
                  const openAlex = work.id.startsWith("https://openalex.org/") ? work.id : undefined;
                  const doi = work.doi?.startsWith("https://doi.org/") ? work.doi : undefined;
                  const label = work.display_name || openAlex?.split("/").pop() || t("NoTitle");
                  return (
                    <tr key={work.id}>
                      <td>
                        <a href={doi ?? openAlex} target="_blank" rel="noreferrer">{label}</a>
                        {doi && <span>{doi.replace("https://doi.org/", "")}</span>}
                      </td>
                      <td>{work.publication_year || t("Unknown")}</td>
                      <td>{work.type ? t(types[work.type] ?? "UnknownType") : t("Unknown")}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="pagination">
            <span>{getTranslationWithParams("Page", t, number.format(start + 1), number.format(end), number.format(filtered.length))}</span>
            <div className="buttons">
              <button className="button button-quiet" type="button" onClick={() => setPage(page - 1)} disabled={page === 0}>
                {t("Previous")}
              </button>
              <button className="button button-quiet" type="button" onClick={() => setPage(page + 1)} disabled={end === filtered.length}>
                {t("Next")}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ResultDetail({ selection }: { selection: Selection }) {
  const [result, setResult] = useState<Results | Pilot>();
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const endpoint = selection.kind === "run" ? "runs" : "pilot";
    getJSON<Results | Pilot>(`/api/${endpoint}/${selection.id}`, { signal: controller.signal })
      .then(setResult)
      .catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [selection.kind, selection.id]);

  if (error) return <p role="alert">{t("LoadFailed")}</p>;
  if (!result) return <Loading />;

  if ("work_ids_by_relevance" in result) {
    return (
      <>
        <h2>{getTranslationWithParams("PilotResult", t, t(queryNames[result.run_id]))}</h2>
        <p className="muted">{t("PilotIds")}</p>
        <WorksTable works={result.work_ids_by_relevance.map(id => ({ id: `https://openalex.org/${id}` }))} />
      </>
    );
  }

  return (
    <>
      <div className="detail-heading">
        <div>
          <h2>{t(queryNames[result.query_id])}</h2>
          <p className="muted">{getTranslationWithParams("Counts", t, number.format(result.saved), number.format(result.total))}</p>
        </div>
        <a className="button button-secondary" href={`/api/runs/${result.id}?download=1`}>
          <Download size={16} />{t("Download")}
        </a>
      </div>
      {result.issue && <p className="notice" role="status">{issueLabel(result.issue)}</p>}
      <WorksTable works={result.works} />
    </>
  );
}

export function History({ runs, selection, onSelect, onBack }: {
  runs: Summary[];
  selection?: Selection;
  onSelect: (selection: Selection) => void;
  onBack: () => void;
}) {
  const active = selection ?? (runs.length ? { kind: "run" as const, id: runs[0].id } : undefined);

  if (!active) {
    return (
      <div className="panel empty">
        <span className="document-icon"><Archive size={24} /></span>
        <h2>{t("NoRuns")}</h2>
        <p className="muted">{t("NoRunsHelp")}</p>
        <button className="button button-primary" type="button" onClick={onBack}>{t("BackToQueries")}</button>
      </div>
    );
  }

  return (
    <div className={runs.length ? "section-layout" : ""}>
      {runs.length > 0 && (
        <aside className="panel links-panel">
          <h2>{t("RunList")}</h2>
          <ul className="run-list">
            {runs.map(run => (
              <li key={run.id}>
                <button type="button" onClick={() => onSelect({ kind: "run", id: run.id })}
                  className={active.id === run.id ? "current" : ""}
                  aria-current={active.id === run.id ? "true" : undefined}>
                  <span className="run-name"><strong>{t(queryNames[run.query_id])}</strong><span className={run.issue ? "pill warning" : "pill success"}>
                    {t(run.issue ? "RunIncomplete" : "RunComplete")}
                  </span></span>
                  <time dateTime={run.started_at}>{getTranslationWithParams("RunDate", t, dateTime.format(new Date(run.started_at)))}</time>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <article className="panel results" aria-label={t("Results")}>
        <ResultDetail key={`${active.kind}/${active.id}`} selection={active} />
      </article>
    </div>
  );
}
