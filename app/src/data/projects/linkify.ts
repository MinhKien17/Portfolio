import type { Project, ProjectDocumentFile } from "./types";

const BASE = "/assets/projects/work-social-network";
const IMG = `${BASE}/docs/images`;
const PHASES = `${BASE}/docs/phases`;

const files = {
  courseProjectReport: {
    id: "course-project-report",
    file: `${BASE}/docs/CourseProjectReportTemplateSWD392_T1MU.html`,
    size: "1.1 MB",
  },
  functionalRequirements: {
    id: "functional-requirements",
    file: `${BASE}/docs/Function Requirements.pdf`,
    size: "575 KB",
  },
  courseTracking: {
    id: "course-tracking",
    file: `${BASE}/docs/course-tracking-t1mu.html`,
    size: "12 KB",
  },
  phase01: {
    id: "report-phase-01",
    file: `${PHASES}/phase-01-overview-requirements.html`,
    size: "502 KB",
  },
  phase02: {
    id: "report-phase-02",
    file: `${PHASES}/phase-02-analysis-erd-rules.html`,
    size: "461 KB",
  },
  phase03: {
    id: "report-phase-03",
    file: `${PHASES}/phase-03-auth-profile-specs.html`,
    size: "497 KB",
  },
  phase04: {
    id: "report-phase-04",
    file: `${PHASES}/phase-04-jobs-social-implementation.html`,
    size: "612 KB",
  },
  phase05: {
    id: "report-phase-05",
    file: `${PHASES}/phase-05-architecture-design.html`,
    size: "462 KB",
  },
} satisfies Record<string, ProjectDocumentFile>;

export const linkify: Project = {
  id: "linkify",
  thumbnail: `${BASE}/imgs/cover.png`,
  heroImage: {
    src: `${IMG}/image19.png`,
    fit: "cover",
    size: "lg",
  },
  diagrams: [
    { id: "system-high-level", image: `${IMG}/image45.png` },
    { id: "context-diagram", image: `${IMG}/image33.png` },
    { id: "use-case-diagram", image: `${IMG}/image28.png` },
    { id: "database-erd", image: `${IMG}/image31.png` },
    { id: "package-diagram", image: `${IMG}/image83.png` },
    { id: "class-diagram", image: `${IMG}/image57.png` },
    { id: "application-state", image: `${IMG}/image74.png` },
  ],
  tech: [
    "Java",
    "Spring Boot",
    "React",
    "MySQL",
    "JWT / OAuth2",
    "WebSocket",
  ],
  links: {
    repository: "https://github.com/Cuongdevcode/Summer2025SWD391_SE1753_T1MU",
    secondaryRepository:
      "https://github.com/Cuongdevcode/Summer2025SWD391_SE1753_T1MU_FE",
  },
  documents: [
    {
      id: "specification",
      files: [
        files.courseProjectReport,
        files.functionalRequirements,
        files.phase01,
        files.phase02,
        files.phase03,
        files.phase04,
        files.phase05,
      ],
    },
    {
      id: "tracking",
      files: [files.courseTracking],
    },
  ],
  weeks: [
    {
      id: "stage-01",
      number: 1,
      evidence: [files.phase01, files.functionalRequirements],
      media: [
        { id: "context-diagram", type: "image", src: `${IMG}/image33.png` },
        { id: "use-case-diagram", type: "image", src: `${IMG}/image28.png` },
      ],
    },
    {
      id: "stage-02",
      number: 2,
      evidence: [files.phase02],
      media: [
        { id: "database-erd", type: "image", src: `${IMG}/image31.png` },
        { id: "database-design", type: "image", src: `${IMG}/image48.png` },
        { id: "login-sequence", type: "image", src: `${IMG}/image58.png` },
      ],
    },
    {
      id: "stage-03",
      number: 3,
      evidence: [files.phase03],
      media: [
        { id: "ui-login", type: "image", src: `${IMG}/image3.png` },
        { id: "ui-register", type: "image", src: `${IMG}/image41.png` },
        { id: "ui-profile", type: "image", src: `${IMG}/image69.png` },
      ],
    },
    {
      id: "stage-04",
      number: 4,
      evidence: [files.phase04],
      media: [
        { id: "ui-feed", type: "image", src: `${IMG}/image19.png` },
        { id: "ui-create-job", type: "image", src: `${IMG}/image1.png` },
        { id: "ui-edit-job", type: "image", src: `${IMG}/image62.png` },
        { id: "ui-delete-job", type: "image", src: `${IMG}/image72.png` },
      ],
    },
    {
      id: "stage-05",
      number: 5,
      evidence: [files.phase05, files.courseTracking],
      media: [
        { id: "system-high-level", type: "image", src: `${IMG}/image45.png` },
        { id: "package-diagram", type: "image", src: `${IMG}/image83.png` },
      ],
    },
  ],
};
