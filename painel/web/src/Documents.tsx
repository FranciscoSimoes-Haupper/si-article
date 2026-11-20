import { BookOpen, ClipboardList, FileText, ListFilter } from "lucide-react";
import { Children, isValidElement, useEffect, useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getDocument, type Document, type DocumentID } from "./api";
import { CopyButton, Loading } from "./controls";
import { documentNames, t } from "./i18n";

const documentIcons = {
  protocolo: BookOpen,
  consultas: ListFilter,
  piloto: FileText,
  "modelo-extracao": ClipboardList,
};

const repository = "https://github.com/FranciscoSimoes-Haupper/si-article";

export function DocumentLinks({ documents, active, onSelect }: {
  documents: Document[];
  active?: DocumentID;
  onSelect: (id: DocumentID) => void;
}) {
  return (
    <div className="document-links">
      {documents.map(({ id }) => {
        const Icon = documentIcons[id];
        return (
          <button key={id} className={active === id ? "current" : ""} onClick={() => onSelect(id)}
            aria-current={active === id ? "page" : undefined} type="button">
            <span className="document-icon"><Icon size={19} /></span>{t(documentNames[id])}
          </button>
        );
      })}
    </div>
  );
}

export function Documents({ documents, id, onSelect }: {
  documents: Document[];
  id: DocumentID;
  onSelect: (id: DocumentID) => void;
}) {
  const [content, setContent] = useState<{ id: DocumentID; markdown?: string }>({ id });
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    getDocument(id, controller.signal)
      .then(markdown => setContent({ id, markdown }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setContent({ id });
          setError(true);
        }
      });
    return () => controller.abort();
  }, [id]);

  function select(next: DocumentID) {
    setError(false);
    onSelect(next);
  }

  return (
    <div className="section-layout">
      <aside className="panel links-panel">
        <DocumentLinks documents={documents} active={id} onSelect={select} />
      </aside>
      <article className="panel reader" aria-label={t(documentNames[id])}>
        {error && content.id === id ? <p role="alert">{t("LoadFailed")}</p>
          : content.id !== id || content.markdown === undefined ? <Loading />
          : <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            a: ({ href, children }) => {
              const document = documents.find(item => item.filename === href);
              if (document) {
                return <a href={`/api/documents/${document.id}`} onClick={event => {
                  if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                    event.preventDefault();
                    select(document.id);
                  }
                }}>{children}</a>;
              }

              const inRepository = href?.startsWith("../../")
                ? `${repository}/blob/main/${href.slice(6)}`
                : href && !href.startsWith("https://") && !href.startsWith("http://") && !href.startsWith("#")
                  ? `${repository}/blob/main/survey/fase-1/${href}`
                  : href;
              return <a href={inRepository} target={href?.startsWith("#") ? undefined : "_blank"} rel="noreferrer">{children}</a>;
            },
            pre: ({ children }) => {
              const item = Children.toArray(children)[0];
              const value = isValidElement<{ children?: ReactNode }>(item) ? item.props.children : undefined;
              return <div className="code-container">
                {typeof value === "string" && <CopyButton value={value.trimEnd()} />}
                <pre>{children}</pre>
              </div>;
            },
          }}>{content.markdown}</ReactMarkdown>}
      </article>
    </div>
  );
}
