import { useMemo, useState } from "react";
import { FileText } from "lucide-react";
import type { ProjectDocument } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import { getExtension } from "../../lib/fileKind";
import DocumentsModal from "./viewer/DocumentsModal";
import type { ResolvedCategory } from "./viewer/documentCache";

type ProjectDocumentsProps = {
  projectId: string;
  documents: ProjectDocument[];
};

export default function ProjectDocuments({
  projectId,
  documents,
}: ProjectDocumentsProps) {
  const { t, tOptional } = useLanguage();
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);
  const projectKey = `projects.items.${projectId}`;

  const categories = useMemo<ResolvedCategory[]>(
    () =>
      documents.map((document) => {
        const label = t(`${projectKey}.documents.${document.id}`);
        if (document.files && document.files.length > 0) {
          return {
            id: document.id,
            label,
            files: document.files.map((item) => ({
              ...item,
              title:
                tOptional(`${projectKey}.documentFiles.${item.id}.title`) ??
                label,
              desc: tOptional(`${projectKey}.documentFiles.${item.id}.desc`),
            })),
          };
        }

        return {
          id: document.id,
          label,
          files: document.file
            ? [
                {
                  id: document.id,
                  file: document.file,
                  title: label,
                },
              ]
            : [],
        };
      }),
    [documents, projectKey, t, tOptional],
  );

  return (
    <>
      <ul className="mt-4 max-w-[56rem] space-y-2">
        {categories.map((category) => {
          const count = category.files.length;
          const extensions = new Set(
            category.files.map((file) => getExtension(file.file).toUpperCase()),
          );
          const singleExt =
            extensions.size === 1 ? [...extensions][0] || "FILE" : null;
          const badge =
            count > 1
              ? singleExt
                ? `${count} ${singleExt}`
                : t("projects.documentViewer.count", { n: count })
              : (singleExt ?? "FILE");

          return (
            <li key={category.id}>
              <button
                type="button"
                onClick={() => setOpenCategoryId(category.id)}
                aria-label={t("projects.openDocument", {
                  title: category.label,
                })}
                className="flex w-full cursor-pointer items-center justify-between gap-3 border border-line bg-surface px-3 py-2.5 text-left text-sm transition-colors duration-200 hover:border-accent-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <FileText
                    className="h-3.5 w-3.5 shrink-0 text-muted"
                    aria-hidden="true"
                  />
                  {category.label}
                </span>
                <span className="shrink-0 rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-muted">
                  {badge}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {openCategoryId ? (
        <DocumentsModal
          categories={categories}
          activeCategoryId={openCategoryId}
          onSelectCategory={setOpenCategoryId}
          onClose={() => setOpenCategoryId(null)}
        />
      ) : null}
    </>
  );
}
