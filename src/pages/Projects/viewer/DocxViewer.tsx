import { useEffect, useRef, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { docxBufferCache, prefetchedUrls } from "./documentCache";

type DocxViewerProps = {
  url: string;
  size?: string;
  onLoaded: (url: string) => void;
};

export default function DocxViewer({ url, size, onLoaded }: DocxViewerProps) {
  const { t } = useLanguage();
  const bodyRef = useRef<HTMLDivElement>(null);
  const styleRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const bodyEl = bodyRef.current;
    const styleEl = styleRef.current;

    if (!bodyEl || !styleEl) return;

    setStatus("loading");
    bodyEl.innerHTML = "";
    styleEl.innerHTML = "";

    const renderDocx = async () => {
      try {
        let buffer = docxBufferCache.get(url);
        if (!buffer) {
          const response = await fetch(url, { signal: controller.signal });
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          buffer = await response.arrayBuffer();
          docxBufferCache.set(url, buffer);
        }
        prefetchedUrls.add(url);

        const { renderAsync } = await import("docx-preview");
        if (cancelled) return;

        bodyEl.innerHTML = "";
        styleEl.innerHTML = "";

        await renderAsync(buffer, bodyEl, styleEl, {
          className: "docx",
          inWrapper: true,
          ignoreWidth: false,
          ignoreHeight: true,
          ignoreFonts: false,
          breakPages: true,
          useBase64URL: true,
        });

        if (!cancelled) {
          setStatus("ready");
          onLoaded(url);
        }
      } catch {
        if (!cancelled && !controller.signal.aborted) {
          setStatus("error");
          onLoaded(url);
        }
      }
    };

    void renderDocx();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [url, onLoaded]);

  return (
    <div className="relative h-full w-full overflow-auto bg-[#e9edf5] text-neutral-900">
      {status === "loading" ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-surface-muted/90 text-muted">
          <Loader2
            className="h-5 w-5 animate-spin text-accent"
            aria-hidden="true"
          />
          <p className="font-mono text-xs">
            {t("projects.documentViewer.loading")}
            {size ? ` · ${size}` : ""}
          </p>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-muted">
          <p className="text-sm">{t("projects.documentViewer.previewError")}</p>
          <a
            href={url}
            download
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs font-medium text-fg transition-colors hover:border-accent-secondary hover:text-accent"
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" />
            {t("projects.documentViewer.download")}
          </a>
        </div>
      ) : null}

      <div ref={styleRef} />
      <div
        ref={bodyRef}
        className="min-h-full [&_.docx-wrapper]:!bg-transparent [&_.docx-wrapper]:!p-4 sm:[&_.docx-wrapper]:!p-6 [&_.docx]:!mx-auto [&_.docx]:!shadow-md"
      />
    </div>
  );
}
