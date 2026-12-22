import { Link } from "react-router-dom";
import type { Project } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { t, tOptional } = useLanguage();
  const projectKey = `projects.items.${project.id}`;
  const title = t(`${projectKey}.title`);
  const subtitle = tOptional(`${projectKey}.subtitle`);
  const fullTitle = subtitle ? `${title} — ${subtitle}` : title;

  return (
    <article className="group flex h-full flex-col border border-line bg-surface transition-colors duration-200 hover:border-accent-secondary focus-within:border-accent-secondary">
      <Link
        to={`/projects/${project.id}`}
        aria-label={`${t("projects.viewDetails")}: ${fullTitle}`}
        className="block overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
      >
        <img
          src={project.thumbnail}
          alt=""
          width={800}
          height={500}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
          {t(`${projectKey}.timeframeValue`)}
        </p>
        <h2 className="mt-2 font-serif text-xl font-bold leading-snug tracking-tight sm:min-h-[4.25rem] xl:min-h-[3.25rem]">
          <Link
            to={`/projects/${project.id}`}
            className="block transition-colors duration-200 hover:text-accent-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span className="block">{title}</span>
            {subtitle ? (
              <>
                <span className="sr-only"> — </span>
                <span className="mt-0.5 block text-xs font-medium leading-5 tracking-normal text-muted text-balance">
                  {subtitle}
                </span>
              </>
            ) : null}
          </Link>
        </h2>
        <p className="prose-cap mt-2 text-sm leading-6 text-muted">
          {t(`${projectKey}.summary`)}
        </p>
      </div>
    </article>
  );
}
