import { BookOpen, ClipboardList, FileSearch, ListChecks } from "lucide-react";
import type { DocumentID } from "./api";
import { t } from "./i18n";

const fullTextChecks = [
  ["MethodSourceTitle", "MethodSourceDescription"],
  ["MethodTaskTitle", "MethodTaskDescription"],
  ["MethodEvaluationTitle", "MethodEvaluationDescription"],
] as const;

const decisions = [
  { label: "MethodIncludeDirect", description: "MethodIncludeDirectDescription", style: "success" },
  { label: "MethodIncludeSupport", description: "MethodIncludeSupportDescription", style: "" },
  { label: "MethodReview", description: "MethodReviewDescription", style: "" },
  { label: "MethodExclude", description: "MethodExcludeDescription", style: "warning" },
] as const;

const reasons = [
  ["MethodDateCode", "MethodDateReason"],
  ["MethodLanguageCode", "MethodLanguageReason"],
  ["MethodTypeCode", "MethodTypeReason"],
  ["MethodTaskCode", "MethodTaskReason"],
  ["MethodEvaluationCode", "MethodEvaluationReason"],
] as const;

const examples = [
  ["MethodExampleDirect", "MethodIncludeDirect"],
  ["MethodExampleSupport", "MethodIncludeSupport"],
  ["MethodExampleExclude", "MethodExclude"],
] as const;

export function AnalysisMethod({ onDocument }: { onDocument: (id: DocumentID) => void }) {
  return (
    <div className="method-layout">
      <div className="method-column">
        <section className="panel method-panel" aria-labelledby="title-abstract">
          <div className="method-heading">
            <span className="document-icon"><FileSearch size={19} /></span>
            <h2 id="title-abstract">{t("MethodTitleAbstract")}</h2>
          </div>
          <p>{t("MethodTitleAbstractDescription")}</p>
          <ul>
            <li>{t("MethodTitleAbstractAdvance")}</li>
            <li>{t("MethodTitleAbstractExclude")}</li>
          </ul>
        </section>
        <section className="panel method-panel" aria-labelledby="full-text">
          <div className="method-heading">
            <span className="document-icon"><ListChecks size={19} /></span>
            <h2 id="full-text">{t("MethodFullText")}</h2>
          </div>
          <ol className="method-checks">
            {fullTextChecks.map(([title, description]) => (
              <li key={title}><strong>{t(title)}</strong><p>{t(description)}</p></li>
            ))}
          </ol>
          <div className="method-note">{t("MethodLimitations")}</div>
        </section>
        <section className="panel method-panel" aria-labelledby="record-decision">
          <div className="method-heading">
            <span className="document-icon"><ClipboardList size={19} /></span>
            <h2 id="record-decision">{t("MethodRecord")}</h2>
          </div>
          <p>{t("MethodRecordDescription")}</p>
          <ul>
            <li><code>{t("MethodDuplicateCode")}</code> {t("MethodDuplicateDescription")}</li>
            <li><code>{t("MethodMissingCode")}</code> {t("MethodMissingDescription")}</li>
          </ul>
          <details className="method-calibration">
            <summary>{t("MethodCalibration")}</summary>
            <p>{t("MethodCalibrationDescription")}</p>
          </details>
          <div className="buttons method-actions">
            <button className="button button-secondary" type="button" onClick={() => onDocument("protocolo")}>
              <BookOpen size={16} />{t("DocProtocol")}
            </button>
            <button className="button button-secondary" type="button" onClick={() => onDocument("modelo-extracao")}>
              <ClipboardList size={16} />{t("DocExtraction")}
            </button>
          </div>
        </section>
      </div>
      <div className="method-column">
        <section className="panel method-panel" aria-labelledby="decisions">
          <h2 id="decisions">{t("MethodDecisions")}</h2>
          <dl className="method-decisions">
            {decisions.map(({ label, description, style }) => (
              <div key={label}>
                <dt><span className={`pill ${style}`}>{t(label)}</span></dt>
                <dd>{t(description)}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="panel method-panel" aria-labelledby="exclusion-reasons">
          <h2 id="exclusion-reasons">{t("MethodReasons")}</h2>
          <p>{t("MethodReasonsDescription")}</p>
          <dl className="method-reasons">
            {reasons.map(([code, description]) => (
              <div key={code}><dt><code>{t(code)}</code></dt><dd>{t(description)}</dd></div>
            ))}
          </dl>
        </section>
        <section className="panel method-panel" aria-labelledby="decision-examples">
          <h2 id="decision-examples">{t("MethodExamples")}</h2>
          <dl className="method-reasons">
            {examples.map(([description, outcome]) => (
              <div key={description}><dt>{t(outcome)}</dt><dd>{t(description)}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
