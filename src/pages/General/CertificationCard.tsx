import { memo, useRef } from "react";
import { ExternalLink } from "lucide-react";
import type { Certification } from "../../data/certifications";
import { useLanguage } from "../../context/LanguageContext";
import { canHover } from "../../hooks/useAnchoredPopover";
import { formatMonth, formatScore } from "../../lib/format";
import AnchoredPopover from "../../components/ui/AnchoredPopover";

type CertificationCardProps = {
  certification: Certification;
  index: number;
  /** Signed distance from the active card; 0 is centred. */
  offset: number;
  /** Live drag distance in pixels. */
  drag: number;
  dragging: boolean;
  active: boolean;
  open: boolean;
  onHoverOpen: (id: string) => void;
  onHoverClose: (id: string) => void;
  onToggle: (id: string) => void;
  onClose: () => void;
  onActivate: (index: number) => void;
  onZoom: (id: string) => void;
};

/** Flat 2D hierarchy: every card faces straight forward, scaling and stepping outward. */
function transform(offset: number, drag: number) {
  const distance = Math.abs(offset);
  const sign = Math.sign(offset);

  let shift = 0;
  let scale = 1;
  if (distance === 1) {
    shift = sign * 98;
    scale = 0.88;
  } else if (distance === 2) {
    shift = sign * 178;
    scale = 0.76;
  } else if (distance > 2) {
    shift = sign * 235;
    scale = 0.68;
  }

  return `translate(-50%, -50%) translateX(calc(${shift}% + ${drag}px)) scale(${scale})`;
}

function visibilityClasses(distance: number) {
  if (distance === 0) return "opacity-100";
  if (distance === 1) return "opacity-70 hover:opacity-85";
  if (distance === 2) {
    return "pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-40 lg:hover:opacity-60";
  }
  return "pointer-events-none opacity-0";
}

function layerIndex(distance: number) {
  if (distance === 0) return 20;
  if (distance === 1) return 10;
  if (distance === 2) return 5;
  return 1;
}

const CertificationCard = memo(function CertificationCard({
  certification,
  index,
  offset,
  drag,
  dragging,
  active,
  open,
  onHoverOpen,
  onHoverClose,
  onToggle,
  onClose,
  onActivate,
  onZoom,
}: CertificationCardProps) {
  const { language, t } = useLanguage();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const title = t(`certifications.items.${certification.id}.title`);
  const popoverId = `cert-info-${certification.id}`;
  const absOffset = Math.abs(offset);
  const hidden = absOffset > 2;

  return (
    <article
      inert={hidden}
      aria-hidden={hidden || undefined}
      className={`absolute left-1/2 top-1/2 w-[var(--card-w)] ${visibilityClasses(absOffset)} ${
        dragging
          ? ""
          : "transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
      }`}
      style={{
        transform: transform(offset, drag),
        zIndex: layerIndex(absOffset),
      }}
    >
      <div
        onClick={!active ? () => onActivate(index) : undefined}
        className={`overflow-hidden rounded-xl border bg-surface transition-shadow duration-300 ${
          active
            ? "border-accent/25 shadow-xl"
            : "cursor-pointer border-line shadow-sm"
        }`}
      >
        <div className="relative bg-surface-muted p-2.5 sm:p-3">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              if (active) {
                onZoom(certification.id);
              } else {
                onActivate(index);
              }
            }}
            aria-label={
              active
                ? t("certifications.zoomLabel", { title })
                : t("certifications.selectLabel", { title })
            }
            className={`block w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              active ? "cursor-zoom-in" : "cursor-pointer"
            }`}
          >
            <img
              src={certification.image}
              alt={title}
              width={800}
              height={600}
              loading="lazy"
              draggable={false}
              className="aspect-[16/10] w-full rounded-sm object-contain"
            />
          </button>
          {active ? (
            <button
              ref={buttonRef}
              type="button"
              aria-label={t("certifications.infoLabel", { title })}
              aria-expanded={open}
              aria-describedby={open ? popoverId : undefined}
              onClick={() => onToggle(certification.id)}
              onMouseEnter={() => {
                if (canHover()) onHoverOpen(certification.id);
              }}
              onMouseLeave={() => {
                if (canHover()) onHoverClose(certification.id);
              }}
              onFocus={() => onHoverOpen(certification.id)}
              onBlur={() => onHoverClose(certification.id)}
              className="absolute right-4 top-4 grid h-6 w-6 place-items-center rounded-full bg-accent font-mono text-[0.625rem] font-semibold text-accent-fg shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              i
            </button>
          ) : null}
        </div>
        <div className="flex flex-col gap-2 p-3.5 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold leading-5">{title}</h3>
            <p className="mt-0.5 text-xs text-muted">
              {t(`certifications.items.${certification.id}.issuer`)} ·{" "}
              {formatMonth(certification.date, language)}
            </p>
          </div>
          {certification.credentialUrl ? (
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noreferrer"
              tabIndex={active ? undefined : -1}
              onClick={(event) => event.stopPropagation()}
              className={`inline-flex shrink-0 items-center gap-1 self-start border-b border-transparent text-xs font-medium text-accent transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:self-end ${
                active ? "" : "pointer-events-none"
              }`}
            >
              {t("certifications.viewCredential")}
              <ExternalLink aria-hidden="true" className="h-3 w-3" />
            </a>
          ) : certification.score ? (
            <span className="shrink-0 self-start font-mono text-xs font-medium text-accent sm:self-end">
              {t("certifications.score", {
                score: formatScore(certification.score, language),
              })}
            </span>
          ) : null}
        </div>
      </div>

      {open && active && buttonRef.current ? (
        <AnchoredPopover
          id={popoverId}
          anchor={buttonRef.current}
          onClose={onClose}
        >
          <p className="mb-2 text-sm font-semibold leading-5 text-fg text-balance">
            {title}
          </p>
          <dl className="space-y-2">
            <div>
              <dt className="font-semibold text-fg">
                {t("certifications.desc")}
              </dt>
              <dd className="mt-0.5">
                {t(`certifications.items.${certification.id}.desc`)}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-fg">
                {t("certifications.usage")}
              </dt>
              <dd className="mt-0.5">
                {t(`certifications.items.${certification.id}.usage`)}
              </dd>
            </div>
          </dl>
        </AnchoredPopover>
      ) : null}
    </article>
  );
});

export default CertificationCard;
