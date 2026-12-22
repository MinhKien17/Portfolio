import type { Project, ProjectDocumentFile } from "./types";

const BASE = "/assets/projects/service-sphere";

const files = {
  cp1Ideation: { id: "cp1-ideation", file: `${BASE}/docs/cp1-ideation.md`, size: "6 KB" },
  cp1BrainstormVi: { id: "cp1-brainstorm-vi", file: `${BASE}/docs/cp1-brainstorm-vi.pdf`, size: "74 KB" },
  cp1ConceptBrief: { id: "cp1-concept-brief", file: `${BASE}/docs/cp1-concept-brief.pdf`, size: "63 KB" },
  cp2ResearchReport: { id: "cp2-research-report", file: `${BASE}/docs/cp2-research-report.pdf`, size: "559 KB" },
  businessModelCanvas: { id: "business-model-canvas", file: `${BASE}/imgs/business-model-canvas.png`, size: "640 KB" },
  cp4FinancialModel: { id: "cp4-financial-model", file: `${BASE}/docs/cp4-financial-model.md`, size: "4 KB" },
  cp2Presentation: { id: "cp2-presentation", file: `${BASE}/docs/cp2-presentation.pdf`, size: "8.6 MB" },
  cp3MvpPresentation: { id: "cp3-mvp-presentation", file: `${BASE}/docs/cp3-mvp-presentation.pdf`, size: "5.5 MB" },
  cp3UiFeedbackNotes: { id: "cp3-ui-feedback-notes", file: `${BASE}/docs/cp3-ui-feedback-notes.pdf`, size: "880 KB" },
  cp3TechnicianWorkflow: { id: "cp3-technician-workflow", file: `${BASE}/docs/cp3-technician-workflow.pdf`, size: "113 KB" },
  cp4PitchDeck: { id: "cp4-pitch-deck", file: `${BASE}/docs/cp4-pitch-deck.pdf`, size: "27.9 MB" },
  exe201Requirements: { id: "exe201-requirements", file: `${BASE}/docs/exe201-requirements.pdf`, size: "71 KB" },
  databaseErd: { id: "database-erd", file: `${BASE}/imgs/database-erd.png`, size: "620 KB" },
  exe201ExecutionReport: { id: "exe201-execution-report", file: `${BASE}/docs/exe201-execution-report.pdf`, size: "131 KB" },
  exe201EngineeringPlan: { id: "exe201-engineering-plan", file: `${BASE}/docs/exe201-engineering-plan.md`, size: "12 KB" },
} satisfies Record<string, ProjectDocumentFile>;

export const serviceSphere: Project = {
  id: "service-sphere",
  thumbnail: `${BASE}/imgs/cover.png`,
  diagrams: [
    { id: "database-erd", image: files.databaseErd.file },
    { id: "business-model-canvas", image: files.businessModelCanvas.file },
  ],
  comparison: {
    beginning: { type: "image", src: files.businessModelCanvas.file },
    final: {
      type: "video",
      src: `${BASE}/videos/figma-demo.mp4`,
      endTime: 105,
    },
  },
  tech: ["Java", "Spring Boot", "React", "MySQL", "DigitalOcean", "Figma"],
  links: {
    repository: "https://github.com/MinhKien17/SerStack-FrontEnd",
    figma:
      "https://www.figma.com/design/2mGEuguxCn65HzinRRpBs9/EXE101-CP3?node-id=27-527&p=f&t=wUiqrxVztyNOKdr2-0",
    facebook: "https://www.facebook.com/profile.php?id=61581419861661",
    instagram: "https://www.instagram.com/servicesphere2/",
  },
  documents: [
    {
      id: "research",
      files: [
        files.cp1Ideation,
        files.cp1BrainstormVi,
        files.cp1ConceptBrief,
        files.cp2ResearchReport,
        files.businessModelCanvas,
        files.cp4FinancialModel,
      ],
    },
    {
      id: "decks",
      files: [
        files.cp2Presentation,
        files.cp3MvpPresentation,
        files.cp3UiFeedbackNotes,
        files.cp3TechnicianWorkflow,
        files.cp4PitchDeck,
      ],
    },
    {
      id: "engineering",
      files: [
        files.exe201Requirements,
        files.databaseErd,
        files.exe201ExecutionReport,
        files.exe201EngineeringPlan,
      ],
    },
  ],
  weeks: [
    {
      id: "stage-01",
      number: 1,
      evidence: [files.cp1Ideation, files.cp1BrainstormVi, files.cp1ConceptBrief],
    },
    {
      id: "stage-02",
      number: 2,
      evidence: [files.cp2ResearchReport, files.cp2Presentation],
      media: [{ id: "bmc", type: "image", src: files.businessModelCanvas.file }],
    },
    {
      id: "stage-03",
      number: 3,
      evidence: [
        files.cp3MvpPresentation,
        files.cp3UiFeedbackNotes,
        files.cp3TechnicianWorkflow,
      ],
      media: [
        {
          id: "figma-walkthrough",
          type: "video",
          src: `${BASE}/videos/figma-demo.mp4`,
          endTime: 105,
        },
      ],
    },
    {
      id: "stage-04",
      number: 4,
      evidence: [files.cp4PitchDeck, files.cp4FinancialModel],
    },
    {
      id: "stage-05",
      number: 5,
      evidence: [
        files.exe201Requirements,
        files.exe201ExecutionReport,
        files.exe201EngineeringPlan,
      ],
      media: [{ id: "database-erd", type: "image", src: files.databaseErd.file }],
    },
  ],
};
