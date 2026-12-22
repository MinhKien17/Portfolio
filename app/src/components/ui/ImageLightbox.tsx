import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Info, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useDialogLifecycle } from "../../hooks/useDialogLifecycle";
import {
  MAX_ZOOM,
  MIN_ZOOM,
  ZOOM_STEP,
  useImageZoom,
} from "../../hooks/useImageZoom";

type ImageLightboxProps = {
  src: string;
  alt: string;
  onClose: () => void;
  imageClassName?: string;
  zoomable?: boolean;
  title?: string;
  caption?: string;
  recap?: string;
  recapPoints?: string[];
};

export default function ImageLightbox({
  src,
  alt,
  onClose,
  imageClassName,
  zoomable = false,
  title,
  caption,
  recap,
  recapPoints,
}: ImageLightboxProps) {
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasRecap = Boolean(recap || (recapPoints && recapPoints.length > 0));
  const [recapOpen, setRecapOpen] = useState(hasRecap);

  useEffect(() => {
    setRecapOpen(hasRecap);
  }, [hasRecap, src]);

  useDialogLifecycle(onClose, closeRef);

  const zoom = useImageZoom(zoomable, src);
  const imageBg =
    imageClassName && /\bbg-/.test(imageClassName) ? "" : "bg-white";

  if (!zoomable && !hasRecap) {
    return createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-label={alt}
        onClick={onClose}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t("actions.close")}
          className="absolute right-4 top-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
        <img
          src={src}
          alt={alt}
          onClick={(event) => event.stopPropagation()}
          className={`max-h-[88svh] max-w-[92vw] rounded-lg object-contain shadow-2xl ${imageBg} ${imageClassName ?? ""}`.trim()}
        />
      </div>,
      document.body,
    );
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ?? alt}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex flex-col gap-3 bg-black/85 p-3 backdrop-blur-xs sm:p-5"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2.5"
      >
        <div className="min-w-0">
          {title ? (
            <p className="truncate font-serif text-base font-bold text-white sm:text-lg">
              {title}
            </p>
          ) : null}
          {caption ? (
            <p className="truncate text-xs text-white/70">{caption}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {zoomable ? (
            <div
              role="group"
              aria-label={t("projects.architecture.zoomControls")}
              className="inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-white/10 p-1 text-white backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => zoom.adjustZoom(-ZOOM_STEP)}
                disabled={zoom.scale <= MIN_ZOOM}
                aria-label={t("projects.architecture.zoomOut")}
                title={t("projects.architecture.zoomOut")}
                className="grid h-7 w-7 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/15 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ZoomOut aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={zoom.resetView}
                aria-label={t("projects.architecture.resetZoom")}
                title={t("projects.architecture.resetZoom")}
                className="min-w-12 cursor-pointer rounded-full px-2 py-1 font-mono text-[0.6875rem] font-semibold tabular-nums transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {Math.round(zoom.scale * 100)}%
              </button>
              <button
                type="button"
                onClick={() => zoom.adjustZoom(ZOOM_STEP)}
                disabled={zoom.scale >= MAX_ZOOM}
                aria-label={t("projects.architecture.zoomIn")}
                title={t("projects.architecture.zoomIn")}
                className="grid h-7 w-7 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/15 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ZoomIn aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
              {zoom.scale > MIN_ZOOM ? (
                <button
                  type="button"
                  onClick={zoom.resetView}
                  aria-label={t("projects.architecture.resetZoom")}
                  title={t("projects.architecture.resetZoom")}
                  className="grid h-7 w-7 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          ) : null}

          {hasRecap ? (
            <button
              type="button"
              onClick={() => setRecapOpen((prev) => !prev)}
              aria-pressed={recapOpen}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                recapOpen
                  ? "border-white bg-white text-neutral-900"
                  : "border-white/15 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Info aria-hidden="true" className="h-3.5 w-3.5" />
              {t("projects.architecture.recap")}
            </button>
          ) : null}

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
      </div>

      <div
        onClick={(event) => event.stopPropagation()}
        className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col gap-3 overflow-hidden md:flex-row"
      >
        <div
          ref={zoom.viewportRef}
          onPointerDown={zoom.onPointerDown}
          onPointerMove={zoom.onPointerMove}
          onPointerUp={zoom.onPointerUp}
          onPointerCancel={zoom.onPointerUp}
          onDoubleClick={zoom.onDoubleClick}
          className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-neutral-950/70 select-none ${
            zoomable
              ? zoom.scale > MIN_ZOOM
                ? zoom.dragging
                  ? "cursor-grabbing touch-none"
                  : "cursor-grab touch-none"
                : "cursor-zoom-in"
              : ""
          }`}
        >
          <img
            src={src}
            alt={alt}
            draggable={false}
            style={
              zoomable
                ? {
                    transform: `translate3d(${zoom.offset.x}px, ${zoom.offset.y}px, 0) scale(${zoom.scale})`,
                    transition: zoom.dragging
                      ? "none"
                      : "transform 150ms ease-out",
                  }
                : undefined
            }
            className={`max-h-[78svh] max-w-full rounded-lg object-contain shadow-2xl ${imageBg} ${imageClassName ?? ""}`.trim()}
          />

          {zoomable ? (
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[0.625rem] tracking-wide text-white/80 backdrop-blur-xs">
              {zoom.scale > MIN_ZOOM
                ? t("projects.architecture.panHint")
                : t("projects.architecture.zoomHint")}
            </span>
          ) : null}
        </div>

        {hasRecap && recapOpen ? (
          <aside className="max-h-[34svh] w-full shrink-0 overflow-y-auto rounded-xl border border-line bg-surface p-4 text-fg shadow-xl md:max-h-none md:w-80 lg:w-96">
            <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-accent">
              {t("projects.architecture.recap")}
            </p>
            {title ? (
              <h3 className="mt-1.5 font-serif text-base font-bold leading-snug text-fg">
                {title}
              </h3>
            ) : null}
            {recap ? (
              <p className="mt-2.5 text-xs leading-6 text-muted">{recap}</p>
            ) : null}
            {recapPoints && recapPoints.length > 0 ? (
              <ul className="mt-3 list-disc space-y-1.5 border-t border-line pt-3 pl-4 text-xs leading-5 text-fg">
                {recapPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            ) : null}
          </aside>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
