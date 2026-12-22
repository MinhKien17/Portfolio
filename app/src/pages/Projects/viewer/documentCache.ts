import type { ProjectDocumentFile } from "../../../data/projects";

export type ResolvedFile = ProjectDocumentFile & {
  title: string;
  desc?: string;
  poster?: string;
  endTime?: number;
};

export type ResolvedCategory = {
  id: string;
  label: string;
  files: ResolvedFile[];
};

export const prefetchedUrls = new Set<string>();
export const docxBufferCache = new Map<string, ArrayBuffer>();
export const markdownCache = new Map<string, string>();

export function parseSizeMb(size?: string): number {
  if (!size) return 0;
  const match = size.match(/([\d.]+)\s*(KB|MB)/i);
  if (!match) return 0;
  const value = Number.parseFloat(match[1]);
  return match[2].toUpperCase() === "MB" ? value : value / 1024;
}
