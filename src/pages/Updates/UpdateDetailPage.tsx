import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Maximize2,
  Sparkles,
} from "lucide-react";
import { updates, type UpdateGalleryItem } from "../../data/updates";
import { useLanguage } from "../../context/LanguageContext";
import BackToTopButton from "../../components/ui/BackToTopButton";
import ImageLightbox from "../../components/ui/ImageLightbox";
import Reveal from "../../components/ui/Reveal";
import UpdateCodeExplorer from "./UpdateCodeExplorer";

function splitLeadIn(text: string): { lead?: string; body: string } {
  const index = text.indexOf(": ");
  if (index <= 0 || index > 72) return { body: text };
  return {
    lead: text.slice(0, index),
    body: text.slice(index + 2),
  };
}

export default function UpdateDetailPage() {
  const { updateId } = useParams();
  const { t, tOptional, tList } = useLanguage();
  const [activeImage, setActiveImage] = useState<{
    item: UpdateGalleryItem;
    title: string;
    caption?: string;
  } | null>(null);

  useEffect(() => {
    setActiveImage(null);
  }, [updateId]);

  const update = updates.find((item) => item.id === updateId);

  if (!update) return <Navigate to="/updates" replace />;

  const itemKey = `updates.items.${update.id}`;
  const title = t(`${itemKey}.title`);
  const subtitle = tOptional(`${itemKey}.subtitle`);
  const description = t(`${itemKey}.description`);
  const role = tOptional(`${itemKey}.role`);
  const tldr = tOptional(`${itemKey}.tldr`);
  const codeIntro = tOptional(`${itemKey}.codeIntro`);
  const body = tList(`${itemKey}.body`);
  const built = tList(`${itemKey}.built`);
  const highlights = tList(`${itemKey}.highlights`);
  const takeaway = tList(`${itemKey}.takeaway`);

  const hasGallery = Boolean(update.gallery && update.gallery.length > 0);
  const hasCode = Boolean(update.codeFiles && update.codeFiles.length > 0);
  const isPortraitGallery = update.gallery?.every(
    (item) => item.aspect === "portrait",
  );

  return (
    <article className="page-pad mx-auto max-w-[88rem] py-[clamp(2.5rem,5vw,4.5rem)]">
      <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-[clamp(2rem,4vw,4rem)]">
        <aside className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <Link
            to="/updates"
            className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            {t("updates.back")}
          </Link>

          <dl className="mt-5 space-y-4 border-t border-line pt-5">
            <div>
              <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                {t("updates.category")}
              </dt>
              <dd className="mt-1.5">
                <span className="rounded-full border border-accent-secondary/35 bg-surface px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent-secondary">
                  {t(`updates.categories.${update.category}`)}
                </span>
              </dd>
            </div>

            {role ? (
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                  {t("updates.role")}
                </dt>
                <dd className="mt-1 text-sm leading-6">{role}</dd>
              </div>
            ) : null}

            {update.tech && update.tech.length > 0 ? (
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                  {t("updates.stack")}
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {update.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[0.625rem] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}

            {update.links?.repository ? (
              <div className="border-t border-line pt-4">
                <a
                  href={update.links.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="ea-link inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                >
                  {t("updates.repository")}
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : null}
          </dl>
        </aside>

        <div className="min-w-0 max-w-[56rem] space-y-10">
          <header className="border-b border-line pb-7">
            <h1
              id="update-title"
              className="font-serif text-[clamp(1.9rem,4vw,3rem)] font-black leading-[1.08] tracking-[-0.03em]"
            >
              <span className="block">{title}</span>
              {subtitle ? (
                <>
                  <span className="sr-only"> — </span>
                  <span className="mt-2 block text-[0.48em] font-bold leading-[1.25] tracking-[-0.02em] text-muted text-balance">
                    {subtitle}
                  </span>
                </>
              ) : null}
            </h1>
            <p className="prose-cap mt-4 text-[0.975rem] leading-8 text-muted">
              {description}
            </p>
          </header>

          {tldr ? (
            <section
              aria-label={t("updates.sections.tldr")}
              className="border border-line border-l-2 border-l-accent bg-bg-secondary/75 p-5"
            >
              <p className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-accent">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                {t("updates.sections.tldr")}
              </p>
              <p className="mt-2 text-sm leading-7 text-fg">{tldr}</p>
            </section>
          ) : null}

          {body.length > 0 ? (
            <section className="space-y-4">
              <h2 className="font-serif text-xl font-bold tracking-tight">
                {t("updates.sections.overview")}
              </h2>
              <div className="space-y-4 text-[0.95rem] leading-8 text-fg">
                {body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ) : null}

          {built.length > 0 ? (
            <Reveal>
              <section className="space-y-4">
                <h2 className="font-serif text-xl font-bold tracking-tight">
                  {t("updates.sections.built")}
                </h2>
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-7 text-fg">
                  {built.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ) : null}

          {highlights.length > 0 ? (
            <Reveal>
              <section className="space-y-4">
                <h2 className="font-serif text-xl font-bold tracking-tight">
                  {t("updates.sections.highlights")}
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {highlights.map((item, index) => {
                    const parsed = splitLeadIn(item);
                    return (
                      <li
                        key={index}
                        className="border border-line bg-surface p-4 text-sm leading-6 text-fg"
                      >
                        {parsed.lead ? (
                          <>
                            <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-accent-secondary text-balance">
                              {parsed.lead}
                            </p>
                            <p className="mt-1.5 text-muted">{parsed.body}</p>
                          </>
                        ) : (
                          <p>{parsed.body}</p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            </Reveal>
          ) : null}

          {hasGallery ? (
            <Reveal>
              <section className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-serif text-xl font-bold tracking-tight">
                    {t("updates.sections.walkthrough")}
                  </h2>
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                    {t("updates.zoomTip")}
                  </p>
                </div>

                <div
                  className={
                    isPortraitGallery
                      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                      : "grid grid-cols-1 gap-4 sm:grid-cols-2"
                  }
                >
                  {update.gallery!.map((item) => {
                    const imgTitle = t(`${itemKey}.gallery.${item.id}.title`);
                    const imgCaption = tOptional(
                      `${itemKey}.gallery.${item.id}.caption`,
                    );
                    const isPortrait = item.aspect === "portrait";

                    return (
                      <figure
                        key={item.id}
                        className="group/shot flex flex-col overflow-hidden border border-line bg-surface transition-colors hover:border-accent-secondary"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImage({
                              item,
                              title: imgTitle,
                              caption: imgCaption,
                            })
                          }
                          aria-label={t("projects.architecture.zoomLabel", {
                            title: imgTitle,
                          })}
                          className={`relative block w-full cursor-zoom-in overflow-hidden bg-[#101425] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                            isPortrait ? "aspect-[3/4]" : "aspect-[16/10]"
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={imgTitle}
                            loading="lazy"
                            className={`h-full w-full transition-transform duration-300 group-hover/shot:scale-[1.02] ${
                              isPortrait
                                ? "object-contain p-2"
                                : "object-contain p-1.5"
                            }`}
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-black/65 text-white opacity-100 backdrop-blur-sm transition-opacity duration-200 sm:opacity-0 sm:group-hover/shot:opacity-100 sm:group-focus-within/shot:opacity-100"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                          </span>
                        </button>
                        <figcaption className="flex-1 border-t border-line p-3">
                          <p className="font-mono text-[0.6875rem] font-semibold text-fg text-balance">
                            {imgTitle}
                          </p>
                          {imgCaption ? (
                            <p className="mt-1 text-xs leading-5 text-muted">
                              {imgCaption}
                            </p>
                          ) : null}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </section>
            </Reveal>
          ) : null}

          {hasCode ? (
            <Reveal>
              <section className="space-y-4">
                <div className="space-y-1">
                  <h2 className="font-serif text-xl font-bold tracking-tight">
                    {t("updates.sections.code")}
                  </h2>
                  {codeIntro ? (
                    <p className="text-sm leading-6 text-muted">
                      {codeIntro}
                    </p>
                  ) : null}
                </div>
                <UpdateCodeExplorer files={update.codeFiles!} />
              </section>
            </Reveal>
          ) : null}

          {takeaway.length > 0 ? (
            <Reveal>
              <section className="space-y-3 border-t border-line pt-7">
                <h2 className="font-serif text-xl font-bold tracking-tight">
                  {t("updates.sections.takeaway")}
                </h2>
                <div className="space-y-3 text-[0.95rem] leading-8 text-muted">
                  {takeaway.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            </Reveal>
          ) : null}
        </div>
      </div>

      <BackToTopButton />

      {activeImage ? (
        <ImageLightbox
          src={activeImage.item.src}
          alt={activeImage.title}
          title={activeImage.title}
          caption={activeImage.caption}
          zoomable
          onClose={() => setActiveImage(null)}
          imageClassName="bg-[#101425] p-2"
        />
      ) : null}
    </article>
  );
}
