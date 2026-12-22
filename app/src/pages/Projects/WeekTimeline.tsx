import { useCallback, useMemo, useState } from "react";
import type { ProjectWeek } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import { ChevronDown, FileText, FileVideo, Image } from "lucide-react";
import { fileKind } from "../../lib/fileKind";
import DocumentsModal from "./viewer/DocumentsModal";
import type { ResolvedCategory, ResolvedFile } from "./viewer/documentCache";

type WeekTimelineProps = {
  projectId: string;
  weeks: ProjectWeek[];
};

const labelClass =
  "text-xs font-bold uppercase tracking-wider text-fg";
const chipClass =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-fg transition-colors hover:border-accent-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const countClass =
  "rounded-full bg-surface-muted px-1.5 font-mono text-[0.625rem] font-semibold leading-4 text-muted";

export default function WeekTimeline({ projectId, weeks }: WeekTimelineProps) {
  const { t, tOptional, tList } = useLanguage();
  const [open, setOpen] = useState<{ weekId: string; fileId?: string } | null>(
    null,
  );
  const projectKey = `projects.items.${projectId}`;

  const resolveFiles = useCallback(
    (week: ProjectWeek): ResolvedFile[] => {
      const weekKey = `${projectKey}.weeks.${week.id}`;
      const fallback = t("projects.evidence.file");

      const documents = (week.evidence ?? []).map((file) => ({
        ...file,
        title:
          tOptional(`${projectKey}.documentFiles.${file.id}.title`) ?? fallback,
      }));

      const media = (week.media ?? []).map((item) => {
        const id = item.id ?? item.src;
        const title = tOptional(`${weekKey}.media.${id}.title`) ?? fallback;
        const desc =
          item.type === "video"
            ? tOptional(`${weekKey}.media.${id}.desc`)
            : undefined;
        return {
          id,
          file: item.src,
          title,
          desc,
          poster: item.poster,
          endTime: item.endTime,
        };
      });

      return [...documents, ...media];
    },
    [projectKey, t, tOptional],
  );

  const resolveMilestoneLabel = useCallback(
    (week: ProjectWeek): string =>
      tOptional(`${projectKey}.weeks.${week.id}.label`) ??
      t("projects.week", { n: week.number }),
    [projectKey, t, tOptional],
  );

  const openWeek = weeks.find((week) => week.id === open?.weekId);
  const openCategories = useMemo<ResolvedCategory[]>(
    () =>
      openWeek
        ? [
            {
              id: openWeek.id,
              label: resolveMilestoneLabel(openWeek),
              files: resolveFiles(openWeek),
            },
          ]
        : [],
    [openWeek, resolveFiles, resolveMilestoneLabel],
  );

  const hasCustomLabels = weeks.some(
    (week) => tOptional(`${projectKey}.weeks.${week.id}.label`) !== undefined,
  );

  return (
    <>
      <ol className="ml-1.5 space-y-3 border-l border-line pl-5">
        {weeks.map((week, index) => {
          const key = `${projectKey}.weeks.${week.id}`;
          const tasks = tList(`${key}.tasks`);
          const files = resolveFiles(week);
          const documentCount = files.filter((file) => {
            const kind = fileKind(file.file);
            return (
              kind === "pdf" ||
              kind === "docx" ||
              kind === "html" ||
              kind === "md"
            );
          }).length;
          const mediaFiles = files.filter((file) => {
            const kind = fileKind(file.file);
            return kind === "video" || kind === "image";
          });
          const videoCount = files.filter(
            (file) => fileKind(file.file) === "video",
          ).length;
          const imageCount = mediaFiles.length - videoCount;

          return (
            <li key={week.id} className="relative">
              <span className="absolute -left-[1.6rem] top-4 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent" />
              <details
                id={week.id}
                open={index === 0}
                className="group scroll-mt-[calc(var(--header-h)+1.5rem)] rounded-lg border border-line bg-surface"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-accent text-balance">
                      {resolveMilestoneLabel(week)}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-balance">
                      {t(`${key}.title`)}
                    </span>
                  </span>
                  <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-4 border-t border-line px-4 py-4 text-sm">
                  <p className="leading-6 text-fg">{t(`${key}.summary`)}</p>

                  {tasks.length > 0 ? (
                    <div>
                      <h4 className={labelClass}>
                        {t("projects.tasksCompleted")}
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5 leading-6 text-fg">
                        {tasks.map((task, taskIndex) => (
                          <li key={taskIndex}>{task}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {files.length > 0 ? (
                    <div>
                      <h4 className={labelClass}>
                        {t("projects.evidence.label")}
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {documentCount > 0 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setOpen({ weekId: week.id, fileId: files[0]?.id })
                            }
                            className={chipClass}
                          >
                            <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                            {t("projects.evidence.docs")}
                            <span className={countClass}>{documentCount}</span>
                          </button>
                        ) : null}
                        {videoCount > 0 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setOpen({
                                weekId: week.id,
                                fileId: files.find(
                                  (file) => fileKind(file.file) === "video",
                                )?.id,
                              })
                            }
                            className={chipClass}
                          >
                            <FileVideo aria-hidden="true" className="h-3.5 w-3.5" />
                            {t("projects.evidence.video")}
                            <span className={countClass}>{videoCount}</span>
                          </button>
                        ) : null}
                        {imageCount > 0 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setOpen({
                                weekId: week.id,
                                fileId: files.find(
                                  (file) => fileKind(file.file) === "image",
                                )?.id,
                              })
                            }
                            className={chipClass}
                          >
                            <Image aria-hidden="true" className="h-3.5 w-3.5" />
                            {t("projects.evidence.image")}
                            <span className={countClass}>{imageCount}</span>
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ) : null}

                  {(() => {
                    const problemText = t(`${key}.problem`).trim();
                    const decisionText = t(`${key}.decision`).trim();
                    if (!problemText && !decisionText) return null;

                    return (
                      <div
                        className={`grid gap-3 ${
                          problemText && decisionText ? "sm:grid-cols-2" : ""
                        }`}
                      >
                        {problemText ? (
                          <div className="rounded-lg bg-surface-muted p-3">
                            <h4 className={labelClass}>
                              {t("projects.problem")}
                            </h4>
                            <div className="mt-1.5 space-y-2 leading-6">
                              {problemText.split("\n").map((line, lineIndex) => (
                                <p key={lineIndex}>{line.trim()}</p>
                              ))}
                            </div>
                          </div>
                        ) : null}
                        {decisionText ? (
                          <div className="rounded-lg bg-surface-muted p-3">
                            <h4 className={labelClass}>
                              {t("projects.decision")}
                            </h4>
                            <div className="mt-1.5 space-y-2 leading-6">
                              {decisionText
                                .split("\n")
                                .map((line, lineIndex) => (
                                  <p key={lineIndex}>{line.trim()}</p>
                                ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    );
                  })()}
                </div>
              </details>
            </li>
          );
        })}
      </ol>

      {openWeek ? (
        <DocumentsModal
          categories={openCategories}
          activeCategoryId={openWeek.id}
          initialFileId={open?.fileId}
          fileListLabel={t(
            hasCustomLabels
              ? "projects.evidence.inStage"
              : "projects.evidence.inWeek",
          )}
          sidebarSide="right"
          onClose={() => setOpen(null)}
        />
      ) : null}
    </>
  );
}
