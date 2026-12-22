import { useSearchParams } from "react-router-dom";
import { projects } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../../components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";

const PAGE_SIZE = 3;

type PageItem = number | "ellipsis";

function getPageItems(current: number, total: number): PageItem[] {
  const pages = new Set<number>([1, total, current]);
  if (current > 1) pages.add(current - 1);
  if (current < total) pages.add(current + 1);

  const sorted = [...pages].sort((a, b) => a - b);
  const items: PageItem[] = [];

  for (let i = 0; i < sorted.length; i++) {
    const page = sorted[i];
    const prev = sorted[i - 1];
    if (prev !== undefined) {
      if (page - prev === 2) {
        items.push(prev + 1);
      } else if (page - prev > 2) {
        items.push("ellipsis");
      }
    }
    items.push(page);
  }

  return items;
}

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const totalPages = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  const rawPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const page = Number.isNaN(rawPage)
    ? 1
    : Math.min(Math.max(1, rawPage), totalPages);

  const start = (page - 1) * PAGE_SIZE;
  const visibleProjects = projects.slice(start, start + PAGE_SIZE);
  const pageItems = getPageItems(page, totalPages);

  const goToPage = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    if (clamped === page) return;
    if (clamped === 1) {
      setSearchParams({});
    } else {
      setSearchParams({ page: String(clamped) });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="projects-heading"
      className="page-pad pt-6 pb-[clamp(3rem,6vw,5rem)]"
    >
      <div className="page-header-in">
        <SectionHeading
          as="h1"
          id="projects-heading"
          title={t("sections.projects.title")}
          subtitle={t("sections.projects.subtitle")}
        >
          {totalPages > 1 ? (
            <nav aria-label={t("projects.pagination.label")}>
              <div className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1">
                <button
                  type="button"
                  onClick={() => goToPage(page - 1)}
                  disabled={page <= 1}
                  aria-label={t("projects.pagination.prev")}
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-surface-muted hover:text-fg disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>

                {pageItems.map((item, index) =>
                  item === "ellipsis" ? (
                    <span
                      key={`ellipsis-${index}`}
                      aria-hidden="true"
                      className="grid h-8 min-w-7 select-none place-items-center font-mono text-xs text-muted"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => goToPage(item)}
                      aria-current={item === page ? "page" : undefined}
                      aria-label={t("projects.pagination.page", { n: item })}
                      className={`grid h-8 min-w-8 cursor-pointer place-items-center rounded-full px-2 font-mono text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        item === page
                          ? "bg-accent text-accent-fg"
                          : "text-muted hover:bg-surface-muted hover:text-fg"
                      }`}
                    >
                      {item}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  onClick={() => goToPage(page + 1)}
                  disabled={page >= totalPages}
                  aria-label={t("projects.pagination.next")}
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-surface-muted hover:text-fg disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </nav>
          ) : null}
        </SectionHeading>
      </div>
      <div
        key={page}
        className="page-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
