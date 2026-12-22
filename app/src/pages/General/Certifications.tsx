import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { certifications } from "../../data/certifications";
import { useLanguage } from "../../context/LanguageContext";
import { useAnchoredPopover } from "../../hooks/useAnchoredPopover";
import ImageLightbox from "../../components/ui/ImageLightbox";
import SectionHeading from "../../components/ui/SectionHeading";
import CertificationCard from "./CertificationCard";

const SWIPE_THRESHOLD = 55;

/** Signed shortest distance from the active card, wrapping both ways. */
function distance(index: number, active: number, count: number) {
  let offset = index - active;
  if (offset > count / 2) offset -= count;
  if (offset < -count / 2) offset += count;
  return offset;
}

export default function Certifications() {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; horizontal: boolean } | null>(
    null,
  );
  const suppressClickUntil = useRef(0);
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const popover = useAnchoredPopover();
  const [zoomed, setZoomed] = useState<string | null>(null);

  const count = certifications.length;

  const go = useCallback(
    (step: number) => {
      if (count === 0) return;
      popover.close();
      setActive((current) => (current + step + count) % count);
    },
    [count, popover.close],
  );

  const activate = useCallback(
    (index: number) => {
      if (performance.now() < suppressClickUntil.current) return;
      popover.close();
      setActive((current) => (index === current ? current : index));
    },
    [popover.close],
  );

  const handleZoom = useCallback(
    (id: string) => {
      popover.close();
      setZoomed(id);
    },
    [popover.close],
  );

  const closeZoom = useCallback(() => setZoomed(null), []);

  if (count === 0) return null;

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0))
      return;
    gesture.current = { x: event.clientX, y: event.clientY, horizontal: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    // Let vertical touch scrolling win.
    if (!start.horizontal && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
      gesture.current = null;
      return;
    }
    if (!start.horizontal && Math.abs(dx) > 8) {
      start.horizontal = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic or already-released pointer: dragging still works without capture.
      }
      setDragging(true);
    }
    if (start.horizontal) {
      const limit = (stageRef.current?.clientWidth ?? 400) * 0.5;
      setDrag(Math.max(-limit, Math.min(limit, dx)));
    }
  };

  const onPointerUp = (
    event: PointerEvent<HTMLDivElement>,
    cancelled = false,
  ) => {
    const start = gesture.current;
    gesture.current = null;
    if (start?.horizontal) {
      const dx = event.clientX - start.x;
      if (!cancelled && Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? 1 : -1);
      suppressClickUntil.current = performance.now() + 300;
    }
    setDrag(0);
    setDragging(false);
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Nothing to release.
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const zoomedCertification = certifications.find(
    (certification) => certification.id === zoomed,
  );

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      data-focus-section
      className="scroll-mt-[var(--header-h)] border-t border-line"
      onKeyDown={onKeyDown}
    >
      <div data-focus-inner className="page-pad py-[clamp(3rem,6vw,5rem)]">
        <SectionHeading
          id="certifications-heading"
          title={t("certifications.title")}
          subtitle={t("certifications.subtitle")}
        />

        <div className="relative [--card-w:min(76vw,34rem)]">
          <div
            ref={stageRef}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label={t("certifications.title")}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={(event) => onPointerUp(event)}
            onPointerCancel={(event) => onPointerUp(event, true)}
            className="relative h-[clamp(22rem,64vw,29.5rem)] touch-pan-y select-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {certifications.map((certification, index) => {
              const offset = distance(index, active, count);
              return (
                <CertificationCard
                  key={certification.id}
                  certification={certification}
                  index={index}
                  offset={offset}
                  drag={drag}
                  dragging={dragging}
                  active={offset === 0}
                  open={popover.openId === certification.id}
                  onHoverOpen={popover.openOnHover}
                  onHoverClose={popover.closeOnHover}
                  onToggle={popover.toggle}
                  onClose={popover.close}
                  onActivate={activate}
                  onZoom={handleZoom}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t("certifications.prev")}
            className="absolute left-1 top-1/2 z-30 grid h-10 w-10 min-h-[2.5rem] min-w-[2.5rem] -translate-y-1/2 cursor-pointer place-items-center text-fg/60 transition-all duration-200 hover:scale-110 hover:text-accent active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:left-[calc(50%-var(--card-w)/2-0.75rem)] sm:h-11 sm:w-11 sm:-translate-x-1/2"
          >
            <ChevronLeft aria-hidden="true" className="h-6 w-6 sm:h-7 sm:w-7" />
          </button>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t("certifications.next")}
            className="absolute right-1 top-1/2 z-30 grid h-10 w-10 min-h-[2.5rem] min-w-[2.5rem] -translate-y-1/2 cursor-pointer place-items-center text-fg/60 transition-all duration-200 hover:scale-110 hover:text-accent active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-[calc(50%-var(--card-w)/2-0.75rem)] sm:h-11 sm:w-11 sm:translate-x-1/2"
          >
            <ChevronRight aria-hidden="true" className="h-6 w-6 sm:h-7 sm:w-7" />
          </button>
        </div>
      </div>

      {zoomedCertification ? (
        <ImageLightbox
          src={zoomedCertification.image}
          alt={t(`certifications.items.${zoomedCertification.id}.title`)}
          onClose={closeZoom}
        />
      ) : null}
    </section>
  );
}
