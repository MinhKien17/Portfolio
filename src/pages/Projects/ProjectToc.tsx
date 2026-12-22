import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import { ArrowLeft, ChevronDown } from "lucide-react";

type TocItem = {
  id: string;
  label: string;
};

type ProjectTocProps = {
  project: Project;
};

export default function ProjectToc({ project }: ProjectTocProps) {
  const { t, tList } = useLanguage();
  const [active, setActive] = useState("overview");
  const [open, setOpen] = useState(false);
  const [showStickyBack, setShowStickyBack] = useState(false);

  const projectKey = `projects.items.${project.id}`;
  const hasConclusion =
    tList(`${projectKey}.conclusion`).length > 0 ||
    tList(`${projectKey}.conclusionPoints`).length > 0;
  const hasNote = tList(`${projectKey}.note`).length > 0;

  const items: TocItem[] = [
    { id: "overview", label: t("projects.toc.overview") },
    { id: "requirements", label: t("projects.toc.requirements") },
    ...(project.diagrams && project.diagrams.length > 0
      ? [{ id: "architecture", label: t("projects.toc.architecture") }]
      : []),
    ...(project.documents.length > 0
      ? [{ id: "documents", label: t("projects.toc.documents") }]
      : []),
    ...(project.weeks.length > 0
      ? [{ id: "timeline", label: t("projects.toc.timeline") }]
      : []),
    ...(hasConclusion
      ? [{ id: "conclusion", label: t("projects.toc.conclusion") }]
      : []),
    ...(hasNote ? [{ id: "note", label: t("projects.toc.note") }] : []),
  ];

  const idsKey = items.map((item) => item.id).join("|");

  useEffect(() => {
    const ids = idsKey.split("|");
    let frame = 0;

    const update = () => {
      frame = 0;
      const topBack = document.getElementById("project-back-top");
      const headerHeight =
        document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      setShowStickyBack(
        topBack
          ? topBack.getBoundingClientRect().bottom <= headerHeight
          : window.scrollY > 120,
      );

      const viewportHeight = window.innerHeight;
      const offset = viewportHeight * 0.3;
      let current = ids[0];

      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      const lastId = ids[ids.length - 1];
      const lastElement = document.getElementById(lastId);
      if (lastElement && window.scrollY > 0) {
        const rect = lastElement.getBoundingClientRect();
        const reachedBottom =
          viewportHeight + window.scrollY >=
          document.documentElement.scrollHeight - 48;
        const lastFullyVisible =
          rect.top <= viewportHeight * 0.65 && rect.bottom <= viewportHeight;

        if (reachedBottom || lastFullyVisible) {
          current = lastId;
        }
      }

      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [idsKey]);

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const target = document.getElementById(id);

    target?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
    setOpen(false);
  };

  const linkClass = (id: string) =>
    `flex min-h-9 items-center border-l-2 py-1.5 pl-4 pr-2 font-mono text-[0.6875rem] uppercase leading-4 tracking-[0.1em] transition-colors ${
      active === id
        ? "border-accent text-accent"
        : "border-transparent text-muted hover:text-fg"
    }`;

  return (
    <>
      <details className="group border border-line bg-surface lg:hidden" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fg [&::-webkit-details-marker]:hidden">
          {t("projects.toc.label")}
          <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
        </summary>
        <nav
          aria-label={t("projects.toc.label")}
          className="border-t border-line px-2 py-2"
        >
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  aria-current={active === item.id ? "location" : undefined}
                  className={`flex min-h-9 items-center px-2 font-mono text-[0.6875rem] uppercase tracking-[0.1em] ${
                    active === item.id ? "text-accent" : "text-muted"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>

      <aside className="hidden lg:block">
        <nav
          aria-label={t("projects.toc.label")}
          className="sticky top-[calc(var(--header-h)+2rem)] max-h-[calc(100svh-var(--header-h)-3rem)] overflow-y-auto pr-1"
        >
          <div
            aria-hidden={!showStickyBack || undefined}
            className={`grid transition-[grid-template-rows,opacity,margin] duration-250 ease-out ${
              showStickyBack
                ? "mb-5 grid-rows-[1fr] opacity-100"
                : "pointer-events-none mb-0 grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <Link
                to="/projects"
                tabIndex={showStickyBack ? 0 : -1}
                className="inline-flex w-full items-center gap-2 border-b border-line pb-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="text-balance">{t("projects.back")}</span>
              </Link>
            </div>
          </div>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-muted">
            {t("projects.toc.label")}
          </p>
          <ul className="mt-3 border-l border-line">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  aria-current={active === item.id ? "location" : undefined}
                  className={`-ml-px ${linkClass(item.id)}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
