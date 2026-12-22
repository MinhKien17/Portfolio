import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, FileCode2, Loader2 } from "lucide-react";
import type { UpdateCodeFile } from "../../data/updates";
import { useLanguage } from "../../context/LanguageContext";
import { encodeAssetPath } from "../../lib/fileKind";

const sourceCache = new Map<string, string>();

type UpdateCodeExplorerProps = {
  files: UpdateCodeFile[];
};

export default function UpdateCodeExplorer({ files }: UpdateCodeExplorerProps) {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState(files[0]?.id ?? "");
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | undefined>(undefined);

  const activeFile = files.find((item) => item.id === activeId) ?? files[0];
  const activeUrl = activeFile ? encodeAssetPath(activeFile.path) : "";

  useEffect(
    () => () => {
      if (copyTimerRef.current !== undefined) {
        window.clearTimeout(copyTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (files.length > 0 && !files.some((item) => item.id === activeId)) {
      setActiveId(files[0].id);
    }
  }, [files, activeId]);

  useEffect(() => {
    if (!activeUrl) return;
    if (copyTimerRef.current !== undefined) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = undefined;
    }
    setCopied(false);

    const cached = sourceCache.get(activeUrl);
    if (cached !== undefined) {
      setContent(cached);
      setLoading(false);
      setError(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetch(activeUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load source file");
        return response.text();
      })
      .then((text) => {
        sourceCache.set(activeUrl, text);
        setContent(text);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setContent(null);
        setError(true);
        setLoading(false);
      });

    return () => controller.abort();
  }, [activeUrl]);

  if (!activeFile) return null;

  const lineCount = content ? content.split(/\r?\n/).length : 0;

  const handleCopy = async () => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      if (copyTimerRef.current !== undefined) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = undefined;
        setCopied(false);
      }, 1800);
    } catch {
      /* clipboard API unavailable */
    }
  };

  return (
    <div className="overflow-hidden border border-line bg-surface">
      <div
        role="tablist"
        aria-label={t("updates.sections.code")}
        className="flex flex-wrap gap-1.5 border-b border-line bg-bg-secondary/75 p-2.5"
      >
        {files.map((file) => {
          const selected = file.id === activeFile.id;
          return (
            <button
              key={file.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(file.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                selected
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-line bg-surface text-muted hover:border-accent-secondary hover:text-fg"
              }`}
            >
              <FileCode2 aria-hidden="true" className="h-3 w-3 shrink-0" />
              <span>{file.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-2 font-mono text-[0.6875rem] text-muted">
        <div className="flex min-w-0 items-center gap-2 truncate">
          <span className="truncate font-semibold text-fg">
            {activeFile.label}
          </span>
          {lineCount > 0 ? (
            <span className="text-muted/80">
              · {t("updates.codeViewer.lines", { n: lineCount })}
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!content}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-line bg-bg px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.1em] text-fg transition-colors hover:border-accent-secondary hover:text-accent disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {copied ? (
              <>
                <Check aria-hidden="true" className="h-3 w-3 text-accent" />
                {t("updates.codeViewer.copied")}
              </>
            ) : (
              <>
                <Copy aria-hidden="true" className="h-3 w-3" />
                {t("updates.codeViewer.copy")}
              </>
            )}
          </button>
          <a
            href={activeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-line bg-bg px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.1em] text-fg transition-colors hover:border-accent-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("updates.codeViewer.raw")}
            <ExternalLink aria-hidden="true" className="h-3 w-3" />
          </a>
        </div>
      </div>

      <div className="max-h-[28rem] overflow-auto bg-[#0e1226] text-[#e6ecff]">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-12 font-mono text-xs text-[#a5b0d6]">
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            <span>{t("updates.codeViewer.loading")}</span>
          </div>
        ) : error ? (
          <p className="p-6 font-mono text-xs text-[#fca5a5]">
            {t("updates.codeViewer.error")}
          </p>
        ) : (
          <pre className="p-4 font-mono text-[0.75rem] leading-6 sm:p-5">
            <code>{content}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
