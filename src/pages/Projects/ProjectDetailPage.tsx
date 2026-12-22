import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { projects } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import { ArrowLeft, ExternalLink, Maximize2 } from "lucide-react";
import ImageLightbox from "../../components/ui/ImageLightbox";
import BackToTopButton from "../../components/ui/BackToTopButton";
import Reveal from "../../components/ui/Reveal";
import ProjectArchitecture from "./ProjectArchitecture";
import ProjectComparison from "./ProjectComparison";
import ProjectDocuments from "./ProjectDocuments";
import ProjectToc from "./ProjectToc";
import WeekTimeline from "./WeekTimeline";

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const { t, tOptional, tList } = useLanguage();
  const [heroZoomOpen, setHeroZoomOpen] = useState(false);
  const project = projects.find((item) => item.id === projectId);

  useEffect(() => {
    setHeroZoomOpen(false);
  }, [projectId]);

  if (!project) return <Navigate to="/projects" replace />;

  const projectKey = `projects.items.${project.id}`;
  const title = t(`${projectKey}.title`);
  const subtitle = tOptional(`${projectKey}.subtitle`);
  const fullTitle = subtitle ? `${title} — ${subtitle}` : title;
  const hasHeaderVisual = Boolean(project.comparison || project.heroImage);
  const heroLabel = project.heroImage ? t(`${projectKey}.heroImageLabel`) : "";
  const requirements = tList(`${projectKey}.requirements`);
  const conclusion = tList(`${projectKey}.conclusion`);
  const conclusionPoints = tList(`${projectKey}.conclusionPoints`);
  const note = tList(`${projectKey}.note`);
  const externalLinks = [
    project.links.repository
      ? {
          href: project.links.repository,
          label:
            tOptional(`${projectKey}.repositoryLabel`) ??
            t("projects.repository"),
        }
      : null,
    project.links.secondaryRepository
      ? {
          href: project.links.secondaryRepository,
          label:
            tOptional(`${projectKey}.secondaryRepositoryLabel`) ??
            t("projects.repository"),
        }
      : null,
    project.links.live
      ? { href: project.links.live, label: t("projects.live") }
      : null,
    project.links.figma
      ? { href: project.links.figma, label: t("projects.figma") }
      : null,
    project.links.facebook
      ? { href: project.links.facebook, label: t("projects.facebook") }
      : null,
    project.links.instagram
      ? { href: project.links.instagram, label: t("projects.instagram") }
      : null,
  ].filter((link): link is { href: string; label: string } => link !== null);

  return (
    <article className="page-pad mx-auto max-w-[88rem] py-[clamp(2.5rem,5vw,4.5rem)]">
      <Link
        id="project-back-top"
        to="/projects"
        className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        {t("projects.back")}
      </Link>

      <div
        className={
          hasHeaderVisual
            ? "relative mt-6 border-b border-line pb-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-8"
            : "mt-6 border-b border-line pb-7"
        }
      >
        <header className="min-w-0">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted">
            {t(`${projectKey}.timeframeValue`)}
          </p>
          <h1
            id="project-title"
            className="mt-3 font-serif text-[clamp(2.1rem,4.6vw,3.6rem)] font-black leading-[1.05] tracking-[-0.03em]"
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
          <p className="prose-cap mt-4 text-[0.95rem] leading-8 text-muted">
            {t(`${projectKey}.summary`)}
          </p>

          {externalLinks.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {externalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="ea-link inline-flex items-center gap-1.5 font-medium text-accent"
                >
                  {link.label}
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          ) : null}
        </header>

        {project.comparison ? (
          <div className="mt-8 lg:-mt-8 lg:mb-1">
            <ProjectComparison
              comparison={project.comparison}
              projectTitle={fullTitle}
            />
          </div>
        ) : project.heroImage ? (
          <div className="mt-8 flex justify-center lg:mt-0 lg:justify-end">
            <figure
              className={`group/frame relative w-full -rotate-1 border border-line bg-surface p-2.5 pb-3 shadow-[0_12px_32px_-12px_rgba(8,6,22,0.24)] transition-all duration-300 ease-out hover:rotate-0 hover:scale-[1.03] hover:border-accent/40 hover:shadow-[0_18px_40px_-12px_rgba(8,6,22,0.3)] focus-within:rotate-0 ${
                project.heroImage.size === "lg"
                  ? "max-w-[31rem] sm:w-[27rem] lg:w-[29rem] xl:w-[33rem]"
                  : "max-w-[23rem] sm:w-[21rem] xl:w-[23.5rem]"
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-4 w-16 -translate-x-1/2 -rotate-1 border-y border-white/35 bg-accent/30 backdrop-blur-[1px]"
              />
              <div
                className={`relative w-full overflow-hidden bg-white ${
                  project.heroImage.size === "lg"
                    ? "aspect-[16/10]"
                    : "aspect-[16/11]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setHeroZoomOpen(true)}
                  aria-label={t("projects.comparison.expand", {
                    label: heroLabel,
                  })}
                  className="block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                >
                  <img
                    src={project.heroImage.src}
                    alt={heroLabel}
                    loading="lazy"
                    className={
                      project.heroImage.fit === "contain"
                        ? "h-full w-full object-contain p-1"
                        : "h-full w-full object-cover object-top"
                    }
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-black/65 text-white opacity-100 backdrop-blur-sm transition-opacity duration-200 sm:opacity-0 sm:group-hover/frame:opacity-100 sm:group-focus-within/frame:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
              <figcaption className="mt-2 text-center font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted text-balance">
                {heroLabel}
              </figcaption>
            </figure>

            {heroZoomOpen ? (
              <ImageLightbox
                src={project.heroImage.src}
                alt={heroLabel}
                title={heroLabel}
                zoomable
                onClose={() => setHeroZoomOpen(false)}
                imageClassName="p-2"
              />
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-[clamp(2rem,4vw,4rem)]">
        <ProjectToc project={project} />

        <div className="min-w-0 space-y-12">
          <section
            id="overview"
            className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
          >
            <h2 className="font-serif text-2xl font-bold tracking-tight">
              {t("projects.toc.overview")}
            </h2>

            <dl className="mt-5 grid max-w-[56rem] gap-5 border-y border-line py-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                  {t("projects.role")}
                </dt>
                <dd className="mt-1 text-sm leading-6">
                  {t(`${projectKey}.roleValue`)}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                  {t("projects.timeframe")}
                </dt>
                <dd className="mt-1 text-sm leading-6">
                  {t(`${projectKey}.timeframeValue`)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                  {t("projects.stack")}
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[0.625rem] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-5 max-w-[56rem] space-y-4 text-[0.95rem] leading-8 text-fg">
              {t(`${projectKey}.overview`)
                .split("\n\n")
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>
          </section>

          <Reveal>
            <section
              id="requirements"
              className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
            >
              <h2 className="font-serif text-2xl font-bold tracking-tight">
                {t("projects.toc.requirements")}
              </h2>

              {requirements.length > 0 ? (
                <ul className="mt-4 max-w-[56rem] list-disc space-y-2 pl-5 text-sm leading-7 text-fg">
                  {requirements.map((requirement, index) => (
                    <li key={index}>{requirement}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          </Reveal>

          {project.diagrams && project.diagrams.length > 0 ? (
            <Reveal>
              <section
                id="architecture"
                className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
              >
                <ProjectArchitecture
                  projectId={project.id}
                  title={t("projects.toc.architecture")}
                  diagrams={project.diagrams}
                />
              </section>
            </Reveal>
          ) : null}

          {project.documents.length > 0 ? (
            <Reveal>
              <section
                id="documents"
                className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
              >
                <h2 className="font-serif text-2xl font-bold tracking-tight">
                  {t("projects.toc.documents")}
                </h2>
                <ProjectDocuments
                  projectId={project.id}
                  documents={project.documents}
                />
              </section>
            </Reveal>
          ) : null}

          {project.weeks.length > 0 ? (
            <Reveal>
              <section
                id="timeline"
                className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
              >
                <h2 className="font-serif text-2xl font-bold tracking-tight">
                  {t("projects.toc.timeline")}
                </h2>
                <div className="mt-4 max-w-[56rem]">
                  <WeekTimeline projectId={project.id} weeks={project.weeks} />
                </div>
              </section>
            </Reveal>
          ) : null}

          {conclusion.length > 0 || conclusionPoints.length > 0 ? (
            <Reveal>
              <section
                id="conclusion"
                className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
              >
                <h2 className="font-serif text-2xl font-bold tracking-tight">
                  {t("projects.toc.conclusion")}
                </h2>
                {conclusion.length > 0 ? (
                  <div className="mt-4 max-w-[56rem] space-y-4 text-[0.95rem] leading-8 text-fg">
                    {conclusion.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}
                {conclusionPoints.length > 0 ? (
                  <ul className="mt-3 max-w-[56rem] list-disc space-y-2.5 pl-5 text-[0.95rem] leading-8 text-fg">
                    {conclusionPoints.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            </Reveal>
          ) : null}

          {note.length > 0 ? (
            <Reveal>
              <section
                id="note"
                className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
              >
                <h2 className="font-serif text-2xl font-bold tracking-tight">
                  {t("projects.toc.note")}
                </h2>
                <div className="relative mt-7 max-w-[56rem] pb-2">
                  <div className="relative flex -rotate-[0.6deg] border border-line/80 bg-white shadow-[6px_7px_0_0_rgba(148,163,184,0.34),0_14px_30px_-16px_rgba(8,6,22,0.18)] transition-transform duration-300 hover:rotate-0">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-3.5 left-12 z-10 h-7 w-28 -rotate-[5deg] bg-[#46a3b8]/85 shadow-[0_2px_6px_rgba(8,6,22,0.12)] sm:left-16 sm:w-36"
                    />
                    <div
                      aria-hidden="true"
                      className="flex shrink-0 flex-col justify-between gap-3 py-5 pl-3.5 pr-2 sm:pl-5 sm:pr-3"
                    >
                      {Array.from({ length: 7 }).map((_, holeIndex) => (
                        <span
                          key={holeIndex}
                          className="block h-3 w-3 rounded-full bg-[#e6ebf5] shadow-[inset_1.5px_1.5px_2px_rgba(8,6,22,0.22)] sm:h-3.5 sm:w-3.5"
                        />
                      ))}
                    </div>
                    <div className="min-w-0 flex-1 space-y-3.5 px-4 py-6 text-[0.95rem] leading-8 text-fg sm:px-7 sm:py-8">
                      {note.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </Reveal>
          ) : null}
        </div>
      </div>

      <BackToTopButton />
    </article>
  );
}
