import {
  Archive, BookOpen, ChevronDown, Database, FileText, GitBranch, Layers3, Link2, ListFilter,
  LoaderCircle, Play, ScanText, Search,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AnalysisMethod } from "./AnalysisMethod";
import { errorCode, getJSON, type Catalog, type DocumentID, type Query, type QueryID, type Summary } from "./api";
import { CopyButton, Loading } from "./controls";
import { DocumentLinks, Documents } from "./Documents";
import { History, type Selection } from "./History";
import { date, getTranslationWithParams, issueLabel, number, queryDescriptions, queryNames, t } from "./i18n";

const navigation = [
  { id: "queries", label: "Queries", icon: Search },
  { id: "method", label: "AnalysisMethod", icon: ScanText },
  { id: "documents", label: "Documents", icon: BookOpen },
  { id: "history", label: "History", icon: Archive },
] as const;

type Section = typeof navigation[number]["id"];

const queryIcons = { A: Layers3, B: Link2, R: BookOpen };

function QueryCard({ query, running, onRun, onPilot }: {
  query: Query;
  running?: QueryID;
  onRun: (id: QueryID) => void;
  onPilot: (id: QueryID) => void;
}) {
  const Icon = queryIcons[query.id];
  return (
    <article className="panel query-card">
      <div className="query-header">
        <span className={`query-icon query-${query.id}`}><Icon size={23} /></span>
        <div>
          <h3>{t(queryNames[query.id])}</h3>
          <p className="muted">{t(queryDescriptions[query.id])}</p>
        </div>
      </div>
      <div className="query-actions">
        <div className="pilot-count">
          <span className="query-id">{query.id}</span>
          <span>{getTranslationWithParams("PilotCount", t, number.format(query.pilot_count))}</span>
        </div>
        <div className="buttons">
          <button type="button" className="button button-quiet" onClick={() => onPilot(query.id)}>{t("ViewPilot")}</button>
          <button type="button" className="button button-primary" onClick={() => onRun(query.id)} disabled={running !== undefined}
            aria-busy={running === query.id} aria-label={getTranslationWithParams("RunNamed", t, t(queryNames[query.id]))}>
            {running === query.id ? <LoaderCircle size={15} className="spin" /> : <Play size={15} />}
            {t(running === query.id ? "Running" : "Run")}
          </button>
        </div>
      </div>
      <details>
        <summary><ChevronDown size={16} />{t("Command")}</summary>
        <div className="code-container"><CopyButton value={query.command} /><pre><code>{query.command}</code></pre></div>
      </details>
    </article>
  );
}

export function App() {
  const [catalog, setCatalog] = useState<Catalog>();
  const [runs, setRuns] = useState<Summary[]>([]);
  const [section, setSection] = useState<Section>("queries");
  const [document, setDocument] = useState<DocumentID>("protocolo");
  const [selection, setSelection] = useState<Selection>();
  const [running, setRunning] = useState<QueryID>();
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    function reportError(reason: unknown) {
      if (!controller.signal.aborted) setError(errorCode(reason));
    }
    getJSON<Catalog>("/api/catalog", options).then(setCatalog).catch(reportError);
    getJSON<Summary[]>("/api/runs", options).then(setRuns).catch(reportError);
    return () => controller.abort();
  }, []);

  function openDocument(id: DocumentID) {
    setDocument(id);
    setSection("documents");
  }

  function openResults(next: Selection) {
    setSelection(next);
    setSection("history");
  }

  async function execute(id: QueryID) {
    setRunning(id);
    setError("");
    try {
      const run = await getJSON<Summary>(`/api/runs/${id}`, { method: "POST" });
      setRuns(current => [run, ...current]);
      openResults({ kind: "run", id: run.id });
    } catch (reason) {
      setError(errorCode(reason));
    } finally {
      setRunning(undefined);
    }
  }

  const selectedNav = navigation.find(item => item.id === section)!;

  return (
    <div className="shell">
      <a className="skip-link" href="#content">{t("MainContent")}</a>
      <aside className="sidebar">
        <button className="brand" type="button" onClick={() => setSection("queries")}>
          <span className="brand-mark"><ListFilter size={24} strokeWidth={2.3} /></span>
          <span>{t("Workspace")}</span>
        </button>
        <nav className="navigation" aria-label={t("Navigation")}>
          {navigation.map(({ id, label, icon: Icon }) => (
            <button key={id} aria-current={section === id ? "page" : undefined} type="button"
              onClick={() => setSection(id)}>
              <Icon size={19} />{t(label)}
            </button>
          ))}
        </nav>
        <a href="https://github.com/FranciscoSimoes-Haupper/si-article" target="_blank" rel="noreferrer" className="repository">
          <GitBranch size={18} />{t("Repository")}
        </a>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb"><span>{t("Phase")}</span><span aria-hidden="true">/</span><strong>{t(selectedNav.label)}</strong></div>
          <div className="local-label"><Database size={15} />{t("LocalData")}</div>
        </header>
        <main id="content" className="main">
          <div className="page-heading">
            <div>
              <h1>{t(section === "queries" ? "DashboardTitle" : selectedNav.label)}</h1>
              {section === "queries" && <p>{t("DashboardDescription")}</p>}
              {section === "method" && <p>{t("MethodDescription")}</p>}
            </div>
            {catalog?.article_available && (
              <a className="button button-secondary article-link" href="/api/article" target="_blank" rel="noreferrer">
                <FileText size={18} />{t("Article")}
              </a>
            )}
          </div>
          {error && <p className="notice" role="alert">{issueLabel(error)}</p>}
          {!catalog && section !== "method" && (error
            ? <button type="button" className="button button-secondary" onClick={() => window.location.reload()}>{t("Retry")}</button>
            : <Loading />)}
          {catalog && section === "queries" && (
            <div className="dashboard-grid">
              <section aria-labelledby="queries-title">
                <div className="section-heading">
                  <h2 id="queries-title">{t("OpenAlexQueries")}</h2>
                  <span className="pill">{getTranslationWithParams("PilotDate", t, date.format(new Date(catalog.pilot_date)))}</span>
                </div>
                <div className="query-grid">
                  {catalog.queries.map(query => <QueryCard key={query.id} query={query} running={running}
                    onRun={execute} onPilot={id => openResults({ kind: "pilot", id })} />)}
                </div>
              </section>
              <aside>
                <div className="section-heading"><h2>{t("StudyDocuments")}</h2></div>
                <div className="panel links-panel">
                  <DocumentLinks documents={catalog.documents} onSelect={openDocument} />
                  <div className="source-note">
                    <h3>{t("OtherSources")}</h3>
                    <p>{t("OtherSourcesDescription")}</p>
                  </div>
                </div>
              </aside>
            </div>
          )}
          {section === "method" && <AnalysisMethod onDocument={openDocument} />}
          {catalog && section === "documents" &&
            <Documents key={document} documents={catalog.documents} id={document} onSelect={openDocument} />}
          {catalog && section === "history" && <History runs={runs} selection={selection} onSelect={openResults} onBack={() => setSection("queries")} />}
        </main>
      </div>
    </div>
  );
}
