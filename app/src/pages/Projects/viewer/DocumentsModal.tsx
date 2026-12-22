import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Download, ExternalLink, Loader2, X } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { useDialogLifecycle } from "../../../hooks/useDialogLifecycle";
import { encodeAssetPath, fileKind, isPrefetchable } from "../../../lib/fileKind";
import {
  getDriveDownloadUrl,
  getDriveFileId,
  getDrivePreviewUrl,
  getDriveViewUrl,
} from "../../../data/driveAssets";
import DocxViewer from "./DocxViewer";
import MarkdownViewer from "./MarkdownViewer";
import {
  markdownCache,
  parseSizeMb,
  prefetchedUrls,
  type ResolvedCategory,
} from "./documentCache";

type DocumentsModalProps = {
  categories: ResolvedCategory[];
  activeCategoryId: string;
  onSelectCategory?: (id: string) => void;
  onClose: () => void;
  /** File to open first, e.g. the chip the reader clicked. */
  initialFileId?: string;
  /** Optional heading override for the file list sidebar. */
  fileListLabel?: string;
  /** Which side the file list rail sits on at md+. Defaults to "left". */
  sidebarSide?: "left" | "right";
};

export default function DocumentsModal({
  categories,
  activeCategoryId,
  onSelectCategory,
  onClose,
  initialFileId,
  fileListLabel,
  sidebarSide,
}: DocumentsModalProps) {
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const activeCategory =
    categories.find((category) => category.id === activeCategoryId) ??
    categories[0];

  const [selectedByCategory, setSelectedByCategory] = useState<
    Record<string, string>
  >(initialFileId ? { [activeCategory.id]: initialFileId } : {});
  const [expandedVideos, setExpandedVideos] = useState<Record<string, boolean>>(
    () => {
      const initialId = initialFileId ?? activeCategory.files[0]?.id;
      const initial = activeCategory.files.find((f) => f.id === initialId);
      return initial && fileKind(initial.file) === "video"
        ? { [initial.id]: true }
        : {};
    },
  );
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const activeFileId =
    selectedByCategory[activeCategory.id] ?? activeCategory.files[0]?.id;
  const activeFile =
    activeCategory.files.find((file) => file.id === activeFileId) ??
    activeCategory.files[0];

  const activeDriveId = activeFile
    ? getDriveFileId(activeFile.file)
    : undefined;
  const activeUrl = activeFile ? encodeAssetPath(activeFile.file) : "";
  const activeKind = activeFile ? fileKind(activeFile.file) : "other";
  const previewUrl = activeDriveId
    ? getDrivePreviewUrl(activeDriveId)
    : activeKind === "pdf"
      ? `${activeUrl}#view=FitH`
      : activeUrl;
  const openTabUrl = activeDriveId
    ? getDriveViewUrl(activeDriveId)
    : activeUrl;
  const downloadUrl = activeDriveId
    ? getDriveDownloadUrl(activeDriveId)
    : activeUrl;
  const isLoading =
    Boolean(previewUrl) &&
    (Boolean(activeDriveId) || activeKind === "pdf" || activeKind === "html") &&
    loadedSrc !== previewUrl;

  useDialogLifecycle(onClose, closeRef);

  // Background prefetch lightweight sibling Markdown files after the active view settles.
  useEffect(() => {
    if (isLoading || !activeCategory) return;

    const candidates = activeCategory.files
      .filter((file) => {
        const url = encodeAssetPath(file.file);
        return (
          isPrefetchable(file.file) &&
          url !== activeUrl &&
          !prefetchedUrls.has(url)
        );
      })
      .sort((a, b) => parseSizeMb(a.size) - parseSizeMb(b.size));

    if (candidates.length === 0) return;

    const controller = new AbortController();

    const prefetchQueue = async () => {
      for (const item of candidates) {
        if (controller.signal.aborted) break;
        const url = encodeAssetPath(item.file);
        try {
          const response = await fetch(url, {
            signal: controller.signal,
            priority: "low",
          } as RequestInit);
          if (response.ok) {
            markdownCache.set(url, await response.text());
            prefetchedUrls.add(url);
          }
        } catch {
          if (controller.signal.aborted) break;
        }
      }
    };

    const timer = window.setTimeout(() => {
      void prefetchQueue();
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [activeCategory, activeUrl, isLoading]);

  const selectFile = (fileId: string) => {
    setSelectedByCategory((prev) => ({
      ...prev,
      [activeCategory.id]: fileId,
    }));
  };

  const handleVideoClick = (fileId: string) => {
    const alreadySelected = fileId === activeFile?.id;
    selectFile(fileId);
    setExpandedVideos((prev) => ({
      ...prev,
      [fileId]: alreadySelected ? !prev[fileId] : true,
    }));
  };

  const toggleVideoDesc = (fileId: string) => {
    setExpandedVideos((prev) => ({
      ...prev,
      [fileId]: !prev[fileId],
    }));
  };

  const showFileList = activeCategory.files.length > 1;
  const showTabs = categories.length > 1;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeCategory.label}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-black/85 p-3 backdrop-blur-xs sm:p-5"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-6xl flex-wrap items-center justify-between gap-3"
      >
        {showTabs ? (
          <div
            role="tablist"
            aria-label={t("projects.toc.documents")}
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-sm"
          >
            {categories.map((category) => {
              const active = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory?.(category.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    active
                      ? "bg-white text-neutral-900"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  <span>{category.label}</span>
                  {category.files.length > 1 ? (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[0.6rem] leading-none ${
                        active
                          ? "bg-neutral-900/10 text-neutral-700"
                          : "bg-white/15 text-white/80"
                      }`}
                    >
                      {category.files.length}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white/70">
            {activeCategory.label}
          </p>
        )}

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t("actions.close")}
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>

      <div
        onClick={(event) => event.stopPropagation()}
        className="flex h-[82svh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-line bg-surface text-fg shadow-2xl md:flex-row"
      >
        {showFileList ? (
          <aside
            className={`flex max-h-[30svh] w-full shrink-0 flex-col border-b border-line bg-bg-secondary/70 md:max-h-none md:w-72 md:border-b-0 lg:w-80 ${
              sidebarSide === "right"
                ? "md:order-last md:border-l"
                : "md:border-r"
            }`}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
                {fileListLabel ?? activeCategory.label}
              </span>
              <span className="font-mono text-[0.625rem] text-muted">
                {t("projects.documentViewer.count", {
                  n: activeCategory.files.length,
                })}
              </span>
            </div>

            <ul className="min-h-0 flex-1 divide-y divide-line/60 overflow-y-auto">
              {activeCategory.files.map((file, index) => {
                const selected = file.id === activeFile?.id;
                const isVideo = fileKind(file.file) === "video";
                const hasVideoDropdown = isVideo && Boolean(file.desc);
                const isExpanded = Boolean(expandedVideos[file.id]);

                if (hasVideoDropdown) {
                  return (
                    <li
                      key={file.id}
                      className={`border-l-2 transition-colors ${
                        selected
                          ? "border-l-accent bg-surface text-fg"
                          : "border-l-transparent text-muted hover:bg-surface/60 hover:text-fg"
                      }`}
                    >
                      <div className="flex items-start gap-2 px-3.5 py-3">
                        <button
                          type="button"
                          onClick={() => handleVideoClick(file.id)}
                          aria-current={selected ? "true" : undefined}
                          aria-expanded={isExpanded}
                          className="min-w-0 flex-1 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted">
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            {file.size ? <span>{file.size}</span> : null}
                          </div>
                          <p
                            className={`mt-1 text-xs font-semibold leading-5 text-balance ${
                              selected ? "text-accent" : "text-fg"
                            }`}
                          >
                            {file.title}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleVideoDesc(file.id)}
                          aria-expanded={isExpanded}
                          aria-label={file.title}
                          className="mt-4 grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded text-muted transition-colors hover:bg-surface-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {isExpanded ? (
                        <p className="border-t border-line/50 px-3.5 py-2.5 text-xs leading-5 text-muted">
                          {file.desc}
                        </p>
                      ) : null}
                    </li>
                  );
                }

                return (
                  <li key={file.id}>
                    <button
                      type="button"
                      onClick={() => selectFile(file.id)}
                      aria-current={selected ? "true" : undefined}
                      className={`w-full cursor-pointer border-l-2 px-3.5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                        selected
                          ? "border-l-accent bg-surface text-fg"
                          : "border-l-transparent text-muted hover:bg-surface/60 hover:text-fg"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted">
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {file.size ? <span>{file.size}</span> : null}
                      </div>
                      <p
                        className={`mt-1 text-xs font-semibold leading-5 text-balance ${
                          selected ? "text-accent" : "text-fg"
                        }`}
                      >
                        {file.title}
                      </p>
                      {file.desc ? (
                        <p className="mt-0.5 line-clamp-2 text-[0.7rem] leading-4 text-muted">
                          {file.desc}
                        </p>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        ) : null}

        {activeFile ? (
          <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold leading-5 text-fg">
                  {activeFile.title}
                </h3>
                {activeKind !== "video" && (activeFile.desc || activeFile.size) ? (
                  <p className="mt-0.5 truncate text-xs text-muted">
                    {[activeFile.desc, activeFile.size]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                ) : activeFile.size ? (
                  <p className="mt-0.5 truncate text-xs text-muted">
                    {activeFile.size}
                  </p>
                ) : null}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {activeDriveId ||
                activeKind === "pdf" ||
                activeKind === "html" ||
                activeKind === "other" ? (
                  <a
                    href={openTabUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 font-mono text-[0.6875rem] font-medium text-fg transition-colors hover:border-accent-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {t("projects.documentViewer.openNewTab")}
                    <ExternalLink aria-hidden="true" className="h-3 w-3" />
                  </a>
                ) : null}
                <a
                  href={downloadUrl}
                  download={activeDriveId ? undefined : true}
                  target={activeDriveId ? "_blank" : undefined}
                  rel={activeDriveId ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 font-mono text-[0.6875rem] font-medium text-fg transition-colors hover:border-accent-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Download aria-hidden="true" className="h-3 w-3" />
                  {t("projects.documentViewer.download")}
                </a>
              </div>
            </div>

            <div className="relative min-h-0 flex-1 bg-surface-muted">
              {activeDriveId ? (
                <>
                  {isLoading ? (
                    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-surface-muted/90 text-muted">
                      <Loader2
                        className="h-5 w-5 animate-spin text-accent"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs">
                        {t("projects.documentViewer.loading")}
                        {activeFile.size ? ` · ${activeFile.size}` : ""}
                      </p>
                    </div>
                  ) : null}

                  <iframe
                    key={previewUrl}
                    src={previewUrl}
                    title={activeFile.title}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    onLoad={() => {
                      prefetchedUrls.add(previewUrl);
                      setLoadedSrc(previewUrl);
                    }}
                    className={`h-full w-full border-0 ${
                      activeKind === "video" ? "bg-black" : ""
                    }`}
                  />
                </>
              ) : activeKind === "docx" ? (
                <DocxViewer
                  url={activeUrl}
                  size={activeFile.size}
                  onLoaded={setLoadedSrc}
                />
              ) : activeKind === "md" ? (
                <MarkdownViewer
                  url={activeUrl}
                  size={activeFile.size}
                  onLoaded={setLoadedSrc}
                />
              ) : activeKind === "video" ? (
                <video
                  key={activeUrl}
                  src={activeUrl}
                  poster={activeFile.poster}
                  controls
                  playsInline
                  onTimeUpdate={
                    activeFile.endTime
                      ? (event) => {
                          if (event.currentTarget.currentTime >= activeFile.endTime!) {
                            event.currentTarget.pause();
                            event.currentTarget.currentTime = activeFile.endTime!;
                          }
                        }
                      : undefined
                  }
                  className="h-full w-full bg-black object-contain"
                />
              ) : activeKind === "image" ? (
                <img
                  key={activeUrl}
                  src={activeUrl}
                  alt={activeFile.title}
                  className="h-full w-full object-contain"
                />
              ) : (
                <>
                  {isLoading ? (
                    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-surface-muted/90 text-muted">
                      <Loader2
                        className="h-5 w-5 animate-spin text-accent"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs">
                        {t("projects.documentViewer.loading")}
                        {activeFile.size ? ` · ${activeFile.size}` : ""}
                      </p>
                    </div>
                  ) : null}

                  <iframe
                    key={previewUrl}
                    src={previewUrl}
                    title={activeFile.title}
                    onLoad={() => {
                      prefetchedUrls.add(previewUrl);
                      setLoadedSrc(previewUrl);
                    }}
                    className={`h-full w-full border-0 ${
                      activeKind === "html" ? "bg-white" : ""
                    }`}
                  />
                </>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
