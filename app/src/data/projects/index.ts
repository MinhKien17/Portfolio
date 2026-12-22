import { evidencePilot } from "./evidencePilot";
import { flms } from "./flms";
import { kosJapan } from "./kosJapan";
import { linkify } from "./linkify";
import { serviceSphere } from "./serviceSphere";
import type { Project } from "./types";

export type {
  Project,
  ProjectComparison,
  ProjectDiagram,
  ProjectDocument,
  ProjectDocumentFile,
  ProjectHeroImage,
  ProjectMedia,
  ProjectWeek,
} from "./types";

export const projects: Project[] = [
  evidencePilot,
  serviceSphere,
  flms,
  linkify,
  kosJapan,
];
