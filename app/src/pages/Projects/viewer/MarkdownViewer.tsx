import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Download, Loader2 } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { markdownCache, prefetchedUrls } from "./documentCache";

type MarkdownViewerProps = {
  url: string;
  size?: string;
  onLoaded: (url: string) => void;
};

type HeadingTag = "h1" | "h2" | "h3" | "h4";

const HEADING_TAGS: Record<number, HeadingTag> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
};

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, index) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={index} className="font-semibold text-fg">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={index}
          className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[0.78em] text-fg"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

export default function MarkdownViewer({
  url,
  size,
  onLoaded,
}: MarkdownViewerProps) {
  const { t } = useLanguage();
  const [content, setContent] = useState<string | null>(
    () => markdownCache.get(url) ?? null,
  );
  const [status, setStatus] = useState<"loading" | "ready" | "error">(() =>
    markdownCache.has(url) ? "ready" : "loading",
  );

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const cached = markdownCache.get(url);
    if (cached !== undefined) {
      setContent(cached);
      setStatus("ready");
      onLoaded(url);
      return;
    }

    setStatus("loading");
    setContent(null);

    const load = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const text = await response.text();
        markdownCache.set(url, text);
        prefetchedUrls.add(url);
        if (!cancelled) {
          setContent(text);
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

    void load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [url, onLoaded]);

  const blocks = useMemo(() => {
    if (!content) return [];
    const lines = content.replace(/\r\n/g, "\n").split("\n");
    const result: ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      if (/^---+$/.test(trimmed)) {
        result.push(<hr key={i} className="my-5 border-line" />);
        i++;
        continue;
      }

      const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (heading) {
        const level = heading[1].length;
        const text = heading[2];
        const Tag = HEADING_TAGS[level] ?? "h4";
        const cls =
          level === 1
            ? "mt-2 mb-3 font-serif text-xl font-bold tracking-tight text-fg"
            : level === 2
              ? "mt-6 mb-2 border-b border-line pb-1.5 font-serif text-lg font-bold text-fg"
              : "mt-4 mb-1.5 text-sm font-bold text-fg";
        result.push(
          <Tag key={i} className={cls}>
            {renderInlineMarkdown(text)}
          </Tag>,
        );
        i++;
        continue;
      }

      if (trimmed.startsWith(">")) {
        const quoteLines: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        result.push(
          <blockquote
            key={`q-${i}`}
            className="my-3 border-l-2 border-accent bg-surface-muted/60 px-4 py-2.5 text-xs leading-6 text-fg"
          >
            {renderInlineMarkdown(quoteLines.join(" "))}
          </blockquote>,
        );
        continue;
      }

      if (trimmed.startsWith("|") && lines[i + 1]?.trim().startsWith("|")) {
        const tableLines: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          tableLines.push(lines[i].trim());
          i++;
        }
        const parseRow = (row: string) =>
          row
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((cell) => cell.trim());
        const headers = parseRow(tableLines[0]);
        const bodyRows = tableLines.slice(2).map(parseRow);
        result.push(
          <div
            key={`t-${i}`}
            className="my-4 overflow-x-auto rounded-lg border border-line"
          >
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-surface-muted font-semibold text-fg">
                <tr>
                  {headers.map((cell, ci) => (
                    <th
                      key={ci}
                      className="border-b border-line px-3 py-2 align-top"
                    >
                      {renderInlineMarkdown(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {bodyRows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2 align-top leading-5">
                        {renderInlineMarkdown(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        continue;
      }

      if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
        const ordered = /^\d+\.\s+/.test(trimmed);
        const listItems: string[] = [];
        while (
          i < lines.length &&
          (/^[-*]\s+/.test(lines[i].trim()) ||
            /^\d+\.\s+/.test(lines[i].trim()))
        ) {
          listItems.push(lines[i].trim().replace(/^(?:[-*]|\d+\.)\s+/, ""));
          i++;
        }
        const ListTag = ordered ? "ol" : "ul";
        result.push(
          <ListTag
            key={`l-${i}`}
            className={`my-2.5 space-y-1.5 pl-5 text-sm leading-6 ${
              ordered ? "list-decimal" : "list-disc"
            }`}
          >
            {listItems.map((item, li) => (
              <li key={li}>{renderInlineMarkdown(item)}</li>
            ))}
          </ListTag>,
        );
        continue;
      }

      const paraLines: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !/^(#{1,4}\s+|---+|>|\||[-*]\s+|\d+\.\s+)/.test(lines[i].trim())
      ) {
        paraLines.push(lines[i].trim());
        i++;
      }
      result.push(
        <p key={`p-${i}`} className="my-2.5 text-sm leading-7 text-fg">
          {renderInlineMarkdown(paraLines.join(" "))}
        </p>,
      );
    }

    return result;
  }, [content]);

  return (
    <div className="relative h-full w-full overflow-y-auto bg-surface text-fg">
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

      {status === "ready" ? (
        <div className="mx-auto max-w-3xl px-5 py-6 sm:px-8">{blocks}</div>
      ) : null}
    </div>
  );
}
