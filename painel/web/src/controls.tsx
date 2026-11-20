import { Check, Copy, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { t } from "./i18n";

export function Loading() {
  return <p role="status" className="loading"><LoaderCircle size={18} className="spin" />{t("Loading")}</p>;
}

export function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="copy">
      <button type="button" className="button button-quiet" onClick={copy}>
        {status === "copied" ? <Check size={16} /> : <Copy size={16} />}
        {t(status === "copied" ? "Copied" : "Copy")}
      </button>
      {status === "error" && <span role="alert">{t("CopyFailed")}</span>}
    </div>
  );
}
