import { useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Download, ExternalLink, Loader2, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import {
  profile,
  type ResumeVersionId,
} from "../../data/profile";
import { useDialogLifecycle } from "../../hooks/useDialogLifecycle";
import { encodeAssetPath } from "../../lib/fileKind";

type ResumeModalProps = {
  onClose: () => void;
};

export default function ResumeModal({ onClose }: ResumeModalProps) {
  const { t, language } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const versions = profile.resumes;
  const defaultVersionId: ResumeVersionId =
    versions.find((v) => v.id === language)?.id ?? versions[0].id;

  const [activeId, setActiveId] = useState<ResumeVersionId>(defaultVersionId);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const activeVersion =
    versions.find((version) => version.id === activeId) ?? versions[0];
  const fileUrl = encodeAssetPath(activeVersion.file);
  const previewUrl = `${fileUrl}#view=FitH`;
  const isLoading = loadedSrc !== previewUrl;

  useDialogLifecycle(onClose, closeRef);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = versions[(index + delta + versions.length) % versions.length];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  };

  const versionKey = `profile.resumeModal.versions.${activeVersion.id}`;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("profile.resumeModal.dialogLabel")}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-black/85 p-3 backdrop-blur-xs sm:p-5"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-5xl flex-wrap items-center justify-between gap-3"
      >
        <div
          role="tablist"
          aria-label={t("profile.resumeModal.switcherLabel")}
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-sm"
        >
          {versions.map((version, index) => {
            const active = version.id === activeVersion.id;
            const key = `profile.resumeModal.versions.${version.id}`;
            return (
              <button
                key={version.id}
                ref={(el) => {
                  tabRefs.current[version.id] = el;
                }}
                id={`resume-tab-${version.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="resume-preview-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveId(version.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active
                    ? "bg-white text-neutral-900"
                    : "text-white/75 hover:text-white"
                }`}
              >
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[0.6rem] leading-none ${
                    active
                      ? "bg-neutral-900/10 text-neutral-700"
                      : "bg-white/15 text-white/80"
                  }`}
                >
                  {t(`${key}.badge`)}
                </span>
                <span>{t(`${key}.tab`)}</span>
              </button>
            );
          })}
        </div>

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
        id="resume-preview-panel"
        role="tabpanel"
        aria-labelledby={`resume-tab-${activeVersion.id}`}
        onClick={(event) => event.stopPropagation()}
        className="flex h-[84svh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-line bg-surface text-fg shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold leading-5 text-fg">
              {t(`${versionKey}.title`)}
            </h3>
            <p className="mt-0.5 truncate text-xs text-muted">
              {t(`${versionKey}.subtitle`)}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={fileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 font-mono text-[0.6875rem] font-medium text-fg transition-colors hover:border-accent-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {t("profile.resumeModal.openNewTab")}
              <ExternalLink aria-hidden="true" className="h-3 w-3" />
            </a>
            <a
              href={fileUrl}
              download={activeVersion.downloadName}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-accent px-3.5 py-1.5 font-mono text-[0.6875rem] font-semibold text-accent-fg transition-colors hover:bg-accent-secondary hover:border-accent-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download aria-hidden="true" className="h-3 w-3" />
              {t(`${versionKey}.download`)}
            </a>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 bg-surface-muted">
          {isLoading ? (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-surface-muted/90 text-muted">
              <Loader2
                className="h-5 w-5 animate-spin text-accent"
                aria-hidden="true"
              />
              <p className="font-mono text-xs">
                {t("profile.resumeModal.loading")}
              </p>
            </div>
          ) : null}

          <iframe
            key={previewUrl}
            src={previewUrl}
            title={t(`${versionKey}.title`)}
            onLoad={() => setLoadedSrc(previewUrl)}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
