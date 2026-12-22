import type { Project, ProjectDocumentFile } from "./types";

const BASE = "/assets/projects/flms";

const reports = {
  report01: { id: "report-01", file: `${BASE}/docs/report-1/index.html`, size: "20 KB" },
  report02: { id: "report-02", file: `${BASE}/docs/report-2/index.html`, size: "22 KB" },
  report03: { id: "report-03", file: `${BASE}/docs/report-3/index.html`, size: "26 KB" },
  report04: { id: "report-04", file: `${BASE}/docs/report-4/index.html`, size: "32 KB" },
  report05: { id: "report-05", file: `${BASE}/docs/report-5/index.html`, size: "34 KB" },
  report06: { id: "report-06", file: `${BASE}/docs/report-6/index.html`, size: "27 KB" },
} satisfies Record<string, ProjectDocumentFile>;

const evaluations = {
  jan: { id: "eval-jan", file: `${BASE}/imgs/eval-jan.png`, size: "255 KB" },
  feb: { id: "eval-feb", file: `${BASE}/imgs/eval-feb.png`, size: "270 KB" },
  mar: { id: "eval-mar", file: `${BASE}/imgs/eval-mar.png`, size: "244 KB" },
  apr: { id: "eval-apr", file: `${BASE}/imgs/eval-apr.png`, size: "244 KB" },
  final: { id: "eval-final", file: `${BASE}/imgs/eval-final.png`, size: "274 KB" },
} satisfies Record<string, ProjectDocumentFile>;

export const flms: Project = {
  id: "flms",
  thumbnail: `${BASE}/imgs/cover.png`,
  heroImage: {
    src: "/assets/general/certifications/OJT2025.jpg",
    fit: "contain",
  },
  tech: [
    "Java",
    "Spring Boot",
    "Thymeleaf",
    "PostgreSQL",
    "Nginx",
    "DeepSeek / Ollama",
  ],
  links: {},
  documents: [
    {
      id: "personal-reports",
      files: [
        reports.report01,
        reports.report02,
        reports.report03,
        reports.report04,
        reports.report05,
        reports.report06,
      ],
    },
    {
      id: "evaluations",
      files: [
        evaluations.jan,
        evaluations.feb,
        evaluations.mar,
        evaluations.apr,
        evaluations.final,
      ],
    },
  ],
  weeks: [
    {
      id: "stage-01",
      number: 1,
      evidence: [reports.report01],
      media: [{ id: evaluations.jan.id, type: "image", src: evaluations.jan.file }],
    },
    {
      id: "stage-02",
      number: 2,
      evidence: [reports.report02, reports.report03],
      media: [{ id: evaluations.feb.id, type: "image", src: evaluations.feb.file }],
    },
    {
      id: "stage-03",
      number: 3,
      evidence: [reports.report04, reports.report05],
      media: [{ id: evaluations.mar.id, type: "image", src: evaluations.mar.file }],
    },
    {
      id: "stage-04",
      number: 4,
      evidence: [reports.report06],
      media: [{ id: evaluations.apr.id, type: "image", src: evaluations.apr.file }],
    },
    {
      id: "stage-05",
      number: 5,
      media: [{ id: evaluations.final.id, type: "image", src: evaluations.final.file }],
    },
  ],
};
