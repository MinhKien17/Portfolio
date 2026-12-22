import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectDiagram } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import { canHover, useAnchoredPopover } from "../../hooks/useAnchoredPopover";
import AnchoredPopover from "../../components/ui/AnchoredPopover";
import ImageLightbox from "../../components/ui/ImageLightbox";

type DiagramCardProps = {
  projectKey: string;
  diagram: ProjectDiagram;
  index: number;
  total: number;
  open: boolean;
  onHoverOpen: (id: string) => void;
  onHoverClose: (id: string) => void;
  onToggle: (id: string) => void;
  onClose: () => void;
  onZoom: (id: string) => void;
};

function DiagramCard({
  projectKey,
  diagram,
  index,
  total,
  open,
  onHoverOpen,
  onHoverClose,
  onToggle,
  onClose,
  onZoom,
}: DiagramCardProps) {
  const { t } = useLanguage();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const diagramKey = `${projectKey}.diagrams.${diagram.id}`;
  const title = t(`${diagramKey}.title`);
  const caption = t(`${diagramKey}.caption`);
  const description = t(`${diagramKey}.desc`);
  const popoverId = `diagram-info-${diagram.id}`;

  return (
    <article
      data-diagram-card
      className="flex w-[min(86%,24rem)] shrink-0 snap-start flex-col border border-line bg-surface transition-colors duration-200 hover:border-accent-secondary sm:w-[24rem] xl:w-[26rem]"
    >
      <div className="relative border-b border-line bg-white p-2.5">
        <button
          type="button"
          onClick={() => onZoom(diagram.id)}
          aria-label={t("projects.architecture.zoomLabel", { title })}
          className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <img
            src={diagram.image}
            alt={title}
            width={1000}
            height={625}
            loading="lazy"
            draggable={false}
            className="aspect-[16/10] w-full object-contain"
          />
        </button>

        <button
          ref={buttonRef}
          type="button"
          aria-label={t("projects.architecture.infoLabel", { title })}
          aria-expanded={open}
          aria-describedby={open ? popoverId : undefined}
          onClick={() => onToggle(diagram.id)}
          onMouseEnter={() => {
            if (canHover()) onHoverOpen(diagram.id);
          }}
          onMouseLeave={() => {
            if (canHover()) onHoverClose(diagram.id);
          }}
          onFocus={() => onHoverOpen(diagram.id)}
          onBlur={() => onHoverClose(diagram.id)}
          className="absolute right-3 top-3 grid h-6 w-6 cursor-pointer place-items-center rounded-full bg-accent font-mono text-[0.625rem] font-semibold text-accent-fg shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          i
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </p>
        <h3 className="mt-1 text-sm font-semibold leading-5 text-fg">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-5 text-muted">{caption}</p>
      </div>

      {open && buttonRef.current ? (
        <AnchoredPopover
          id={popoverId}
          anchor={buttonRef.current}
          onClose={onClose}
        >
          <p className="mb-2 text-sm font-semibold leading-5 text-fg text-balance">
            {title}
          </p>
          <dl className="space-y-1">
            <dt className="font-semibold text-fg">
              {t("projects.architecture.desc")}
            </dt>
            <dd className="mt-0.5">{description}</dd>
          </dl>
        </AnchoredPopover>
      ) : null}
    </article>
  );
}

type ProjectArchitectureProps = {
  projectId: string;
  title: string;
  diagrams: ProjectDiagram[];
};

export default function ProjectArchitecture({
  projectId,
  title,
  diagrams,
}: ProjectArchitectureProps) {
  const { t, tList } = useLanguage();
  const projectKey = `projects.items.${projectId}`;
  const trackRef = useRef<HTMLDivElement>(null);
  const popover = useAnchoredPopover();
  const [zoomed, setZoomed] = useState<string | null>(null);

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      popover.close();
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll <= 0) return;

      const firstCard = track.querySelector<HTMLElement>("[data-diagram-card]");
      const step = (firstCard?.offsetWidth ?? 384) + 16;

      if (direction === 1) {
        if (track.scrollLeft >= maxScroll - 4) {
          track.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          track.scrollBy({ left: step, behavior: "smooth" });
        }
      } else if (track.scrollLeft <= 4) {
        track.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        track.scrollBy({ left: -step, behavior: "smooth" });
      }
    },
    [popover.close],
  );

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(-1);
    }
  };

  const closeZoom = useCallback(() => setZoomed(null), []);
  const handleZoom = useCallback(
    (id: string) => {
      popover.close();
      setZoomed(id);
    },
    [popover.close],
  );

  const zoomedDiagram = diagrams.find((diagram) => diagram.id === zoomed);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-serif text-2xl font-bold tracking-tight">
          {title}
        </h2>

        {diagrams.length > 1 ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={t("projects.architecture.prev")}
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-200 hover:border-accent-secondary hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={t("projects.architecture.next")}
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-200 hover:border-accent-secondary hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>

      <div className="mt-4">
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={title}
          onKeyDown={onKeyDown}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden"
        >
          {diagrams.map((diagram, index) => (
            <DiagramCard
              key={diagram.id}
              projectKey={projectKey}
              diagram={diagram}
              index={index}
              total={diagrams.length}
              open={popover.openId === diagram.id}
              onHoverOpen={popover.openOnHover}
              onHoverClose={popover.closeOnHover}
              onToggle={popover.toggle}
              onClose={popover.close}
              onZoom={handleZoom}
            />
          ))}
        </div>
      </div>

      {zoomedDiagram ? (
        <ImageLightbox
          src={zoomedDiagram.image}
          alt={t(`${projectKey}.diagrams.${zoomedDiagram.id}.title`)}
          title={t(`${projectKey}.diagrams.${zoomedDiagram.id}.title`)}
          caption={t(`${projectKey}.diagrams.${zoomedDiagram.id}.caption`)}
          recap={t(`${projectKey}.diagrams.${zoomedDiagram.id}.desc`)}
          recapPoints={tList(
            `${projectKey}.diagrams.${zoomedDiagram.id}.recap`,
          )}
          zoomable
          onClose={closeZoom}
          imageClassName="p-3"
        />
      ) : null}
    </>
  );
}
