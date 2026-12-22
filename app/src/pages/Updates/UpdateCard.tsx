import { useId } from "react";
import { Link } from "react-router-dom";
import type { Update } from "../../data/updates";
import { useLanguage } from "../../context/LanguageContext";
import { formatDate } from "../../lib/format";
import { ArrowRight } from "lucide-react";

type UpdateCardProps = {
  update: Update;
};

function FramePin() {
  const id = useId();
  const headId = `${id}-head`;
  const neckId = `${id}-neck`;

  return (
    <svg
      viewBox="0 0 40 44"
      aria-hidden="true"
      className="pointer-events-none absolute left-[49.7%] top-[12.5%] z-20 h-9 w-9 -translate-x-1/2 drop-shadow-[0_6px_6px_rgba(8,6,22,0.3)] sm:h-10 sm:w-10"
    >
      <defs>
        <radialGradient id={headId} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#48a8f0" />
          <stop offset="55%" stopColor="#0969B3" />
          <stop offset="100%" stopColor="#12277a" />
        </radialGradient>
        <linearGradient id={neckId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#162e93" />
          <stop offset="50%" stopColor="#1d7ed0" />
          <stop offset="100%" stopColor="#0c1c59" />
        </linearGradient>
      </defs>
      {/* Soft cast shadow on the Polaroid rim */}
      <ellipse cx="22.5" cy="36" rx="7.5" ry="2.6" fill="rgba(8,6,22,0.22)" />
      {/* Steel needle */}
      <path d="M19 30 L21 30 L20 37.5 Z" fill="#64748b" />
      {/* Pin base collar */}
      <ellipse cx="20" cy="27.5" rx="9" ry="4.2" fill="#0d4f8a" />
      <ellipse cx="20" cy="26.5" rx="8.6" ry="3.8" fill={`url(#${headId})`} />
      {/* Pin stem */}
      <path d="M16 17 L24 17 L23 26.5 L17 26.5 Z" fill={`url(#${neckId})`} />
      {/* Glossy top cap */}
      <circle cx="20" cy="14" r="9.5" fill={`url(#${headId})`} />
      <ellipse
        cx="16.8"
        cy="10.8"
        rx="3.4"
        ry="2"
        transform="rotate(-28 16.8 10.8)"
        fill="rgba(255,255,255,0.45)"
      />
    </svg>
  );
}

export default function UpdateCard({ update }: UpdateCardProps) {
  const { language, t, tOptional } = useLanguage();
  const itemKey = `updates.items.${update.id}`;
  const title = t(`${itemKey}.title`);
  const subtitle = tOptional(`${itemKey}.subtitle`);
  const fullTitle = subtitle ? `${title} — ${subtitle}` : title;
  const frameCaption = tOptional(`${itemKey}.frameCaption`);
  const previewImages =
    update.cardImages && update.cardImages.length > 0
      ? update.cardImages
      : update.image
        ? [update.image]
        : [];
  const hasPreview = previewImages.length > 0;

  return (
    <article className="group border border-line bg-surface transition-colors duration-200 hover:border-accent-secondary focus-within:border-accent-secondary">
      <Link
        to={`/updates/${update.id}`}
        aria-label={`${t("updates.readMore")}: ${fullTitle}`}
        className={`p-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:p-6 ${hasPreview
            ? "grid gap-6 md:grid-cols-[minmax(0,1fr)_20.5rem] md:items-center lg:grid-cols-[minmax(0,1fr)_23rem] xl:grid-cols-[minmax(0,1fr)_25.5rem]"
            : "block"
          }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
            <time dateTime={update.date}>
              {formatDate(update.date, language)}
            </time>
            <span className="rounded-full border border-accent-secondary/35 bg-bg px-2 py-0.5 text-accent-secondary">
              {t(`updates.categories.${update.category}`)}
            </span>
          </div>
          <h2 className="mt-3 font-serif text-xl font-bold leading-snug tracking-tight">
            <span className="block">{title}</span>
            {subtitle ? (
              <>
                <span className="sr-only"> — </span>
                <span className="mt-0.5 block text-xs font-medium leading-5 tracking-normal text-muted text-balance">
                  {subtitle}
                </span>
              </>
            ) : null}
          </h2>
          <p className="prose-cap mt-2 text-sm leading-6 text-muted">
            {t(`updates.items.${update.id}.description`)}
          </p>
          {update.tech && update.tech.length > 0 ? (
            <ul
              aria-label={t("updates.stack")}
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {update.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-bg px-2 py-0.5 font-mono text-[0.625rem] text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          <span className="ea-link mt-4 inline-flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-accent">
            {t("updates.readMore")}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </span>
        </div>

        {hasPreview ? (
          <div className="flex items-center justify-center">
            <figure className="relative -my-10 aspect-square w-72 origin-[50%_18%] -rotate-2 drop-shadow-[0_14px_24px_rgba(8,6,22,0.2)] transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-[1.03] group-hover:drop-shadow-[0_18px_30px_rgba(8,6,22,0.26)] group-focus-within:rotate-0 sm:-my-12 sm:w-80 md:-my-14 md:w-full">
              <FramePin />
              <div
                className="absolute overflow-hidden bg-[#101425]"
                style={{
                  left: "7.9%",
                  top: "20.4%",
                  width: "84%",
                  height: "49.7%",
                }}
              >
                {previewImages.length > 1 ? (
                  <div className="flex h-full w-full items-center justify-center gap-2 p-2">
                    {previewImages.map((src, index) => (
                      <img
                        key={src}
                        src={src}
                        alt={index === 0 ? (frameCaption ?? title) : ""}
                        loading="lazy"
                        className="h-full max-w-[48%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={previewImages[0]}
                    alt={frameCaption ?? title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${update.imageFit === "cover"
                        ? "object-cover"
                        : "object-contain p-1.5"
                      }`}
                  />
                )}
              </div>
              <img
                src="/assets/updates/update-frame.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none relative z-10 block h-full w-full select-none"
              />
              {frameCaption ? (
                <figcaption
                  className="pointer-events-none absolute z-20 flex items-center justify-center px-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted"
                  style={{
                    left: "8%",
                    top: "70.3%",
                    width: "83.6%",
                    height: "11.2%",
                  }}
                >
                  <span className="truncate">{frameCaption}</span>
                </figcaption>
              ) : null}
            </figure>
          </div>
        ) : null}
      </Link>
    </article>
  );
}
