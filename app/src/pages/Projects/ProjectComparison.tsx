import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, Pause, Play, X } from "lucide-react";
import type {
  ProjectComparison as ProjectComparisonData,
  ProjectMedia,
} from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import { useDialogLifecycle } from "../../hooks/useDialogLifecycle";

type Side = "beginning" | "final";

type ProjectComparisonProps = {
  comparison: ProjectComparisonData;
  projectTitle: string;
};

type FrameProps = {
  media: ProjectMedia;
  label: string;
  tiltClass: string;
  tapeClass: string;
  modalOpen: boolean;
  onOpen: () => void;
};

function MediaFrame({
  media,
  label,
  tiltClass,
  tapeClass,
  modalOpen,
  onOpen,
}: FrameProps) {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(media.type === "video");
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || media.type !== "video") return;

    if (modalOpen) {
      video.pause();
    } else if (!userPaused) {
      video.play().catch(() => {
        setPlaying(false);
      });
    }
  }, [modalOpen, userPaused, media.type]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {
        setPlaying(false);
      });
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <figure
      className={`group/frame relative w-full max-w-[19.5rem] border border-line bg-surface p-2.5 pb-3 shadow-[0_12px_32px_-12px_rgba(8,6,22,0.24)] transition-all duration-300 ease-out hover:z-30 hover:rotate-0 hover:scale-[1.03] hover:border-accent/40 hover:shadow-[0_18px_40px_-12px_rgba(8,6,22,0.3)] focus-within:z-30 focus-within:rotate-0 sm:w-[16rem] lg:w-[16.5rem] xl:w-[19.5rem] 2xl:w-[21rem] ${tiltClass}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2.5 left-1/2 z-20 h-4 w-14 -translate-x-1/2 border-y border-white/35 backdrop-blur-[1px] ${tapeClass}`}
      />

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
        {media.type === "video" ? (
          <>
            <video
              ref={videoRef}
              src={media.src}
              poster={media.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={
                media.endTime
                  ? (event) => {
                      if (event.currentTarget.currentTime >= media.endTime!) {
                        event.currentTarget.currentTime = 0;
                      }
                    }
                  : undefined
              }
              onClick={onOpen}
              className="h-full w-full cursor-pointer object-cover"
            />
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-1.5 bg-gradient-to-t from-black/60 via-black/25 to-transparent p-2 transition-opacity duration-200 ${
                !playing
                  ? "opacity-100"
                  : "opacity-100 sm:opacity-0 sm:group-hover/frame:opacity-100 sm:group-focus-within/frame:opacity-100"
              }`}
            >
              <button
                type="button"
                onClick={togglePlay}
                aria-label={
                  playing
                    ? t("projects.comparison.pause")
                    : t("projects.comparison.play")
                }
                title={
                  playing
                    ? t("projects.comparison.pause")
                    : t("projects.comparison.play")
                }
                className="pointer-events-auto grid h-7 w-7 cursor-pointer place-items-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {playing ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={onOpen}
                aria-label={t("projects.comparison.expand", { label })}
                title={t("projects.comparison.expand", { label })}
                className="pointer-events-auto grid h-7 w-7 cursor-pointer place-items-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={onOpen}
            aria-label={t("projects.comparison.expand", { label })}
            className="block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
          >
            <img
              src={media.src}
              alt={label}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-black/65 text-white opacity-100 backdrop-blur-sm transition-opacity duration-200 sm:opacity-0 sm:group-hover/frame:opacity-100 sm:group-focus-within/frame:opacity-100"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </button>
        )}
      </div>

      <figcaption className="mt-2 text-center font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </figcaption>
    </figure>
  );
}

type ComparisonModalProps = {
  comparison: ProjectComparisonData;
  projectTitle: string;
  activeSide: Side;
  onSelectSide: (side: Side) => void;
  onClose: () => void;
};

function ComparisonModal({
  comparison,
  projectTitle,
  activeSide,
  onSelectSide,
  onClose,
}: ComparisonModalProps) {
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);

  useDialogLifecycle(onClose, closeRef);

  const activeMedia = comparison[activeSide];
  const activeLabel = t(`projects.comparison.${activeSide}`);
  const sides: Side[] = ["beginning", "final"];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("projects.comparison.modalLabel", {
        title: projectTitle,
        label: activeLabel,
      })}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-[92vw] items-center justify-between gap-4"
      >
        <div
          role="group"
          aria-label={t("projects.comparison.label")}
          className="inline-flex items-center rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-sm"
        >
          {sides.map((side) => {
            const active = side === activeSide;
            return (
              <button
                key={side}
                type="button"
                onClick={() => onSelectSide(side)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active
                    ? "bg-white text-neutral-900"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {t(`projects.comparison.${side}`)}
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
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[82svh] max-w-[92vw] items-center justify-center"
      >
        {activeMedia.type === "video" ? (
          <video
            key={activeMedia.src}
            src={activeMedia.src}
            poster={activeMedia.poster}
            controls
            autoPlay
            loop
            muted
            playsInline
            onTimeUpdate={
              activeMedia.endTime
                ? (event) => {
                    if (event.currentTarget.currentTime >= activeMedia.endTime!) {
                      event.currentTarget.currentTime = 0;
                    }
                  }
                : undefined
            }
            className="max-h-[82svh] max-w-[92vw] rounded-lg bg-black object-contain shadow-2xl"
          />
        ) : (
          <img
            src={activeMedia.src}
            alt={t("projects.comparison.modalLabel", {
              title: projectTitle,
              label: activeLabel,
            })}
            className="max-h-[82svh] max-w-[92vw] rounded-lg bg-surface object-contain shadow-2xl"
          />
        )}
      </div>
    </div>,
    document.body,
  );
}

export default function ProjectComparison({
  comparison,
  projectTitle,
}: ProjectComparisonProps) {
  const { t } = useLanguage();
  const [modalSide, setModalSide] = useState<Side | null>(null);

  return (
    <>
      <div
        aria-label={t("projects.comparison.label")}
        className="relative flex flex-col items-center justify-center gap-6 pt-3 pb-4 sm:flex-row sm:items-start sm:gap-5 sm:pt-5 sm:pb-9 lg:justify-end xl:gap-7"
      >
        <MediaFrame
          media={comparison.beginning}
          label={t("projects.comparison.beginning")}
          tiltClass="z-10 -rotate-3 sm:-translate-y-4"
          tapeClass="-rotate-3 bg-accent-secondary/30"
          modalOpen={modalSide !== null}
          onOpen={() => setModalSide("beginning")}
        />

        <MediaFrame
          media={comparison.final}
          label={t("projects.comparison.final")}
          tiltClass="z-20 rotate-2 sm:translate-y-7 xl:translate-y-8"
          tapeClass="rotate-2 bg-accent/30"
          modalOpen={modalSide !== null}
          onOpen={() => setModalSide("final")}
        />
      </div>

      {modalSide ? (
        <ComparisonModal
          comparison={comparison}
          projectTitle={projectTitle}
          activeSide={modalSide}
          onSelectSide={setModalSide}
          onClose={() => setModalSide(null)}
        />
      ) : null}
    </>
  );
}
