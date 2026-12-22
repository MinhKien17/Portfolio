export type FileKind =
  | "docx"
  | "pdf"
  | "html"
  | "md"
  | "video"
  | "image"
  | "other";

const VIDEO_EXTENSIONS = ["mp4", "webm", "mov", "m4v", "ogv"];
const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp", "avif", "svg"];

export function getExtension(path: string): string {
  return path.split(".").pop()?.toLowerCase() ?? "";
}

export function fileKind(path: string): FileKind {
  const ext = getExtension(path);
  if (ext === "docx") return "docx";
  if (ext === "pdf") return "pdf";
  if (ext === "html" || ext === "htm") return "html";
  if (ext === "md" || ext === "markdown") return "md";
  if (VIDEO_EXTENSIONS.includes(ext)) return "video";
  if (IMAGE_EXTENSIONS.includes(ext)) return "image";
  return "other";
}

/** Encode each path segment so characters like #, ?, and spaces never break URLs. */
export function encodeAssetPath(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

/** Only prefetch lightweight Markdown files; skip PDFs, DOCXs, videos and images. */
export function isPrefetchable(path: string): boolean {
  return fileKind(path) === "md";
}
