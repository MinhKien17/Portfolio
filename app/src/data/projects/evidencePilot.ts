import type { Project, ProjectDocumentFile } from "./types";

const BASE = "/assets/projects/evidence-pilot";

const meetingRecord = (week: number): ProjectDocumentFile => ({
  id: `record-week-${String(week).padStart(2, "0")}`,
  file: `${BASE}/docs/records/BienBanHop_Capstone_Week ${week}.docx`,
  size: "2.2 MB",
});

const reports = {
  report1: {
    id: "report-1",
    file: `${BASE}/docs/reports/Report1_EvidencePilot.pdf`,
    size: "535 KB",
  },
  report2: {
    id: "report-2",
    file: `${BASE}/docs/reports/Report2_EvidencePilot_Project Management Plan.pdf`,
    size: "762 KB",
  },
  report3: {
    id: "report-3",
    file: `${BASE}/docs/reports/Report3_Software Requirement Specification.pdf`,
    size: "12.2 MB",
  },
  report4: {
    id: "report-4",
    file: `${BASE}/docs/reports/Report4_Software Design Document.pdf`,
    size: "9.3 MB",
  },
  report5: {
    id: "report-5",
    file: `${BASE}/docs/reports/Report5_Test Documentation.pdf`,
    size: "663 KB",
  },
  report6: {
    id: "report-6",
    file: `${BASE}/docs/reports/Report6_Software User Guides.pdf`,
    size: "7.3 MB",
  },
  report7: {
    id: "report-7",
    file: `${BASE}/docs/reports/Report7_Final Project Report.pdf`,
    size: "30.3 MB",
  },
  recordFinal: {
    id: "record-final",
    file: `${BASE}/docs/records/EvidencePilot_Report_Final.docx`,
    size: "2.2 MB",
  },
} satisfies Record<string, ProjectDocumentFile>;

export const evidencePilot: Project = {
  id: "evidence-pilot",
  thumbnail: `${BASE}/imgs/cover.png`,
  diagrams: [
    { id: "system-architecture", image: `${BASE}/imgs/system-architecture.png` },
    { id: "system-context", image: `${BASE}/imgs/system-context-diagram.png` },
    { id: "runtime-flow", image: `${BASE}/imgs/flow-diagram.png` },
    { id: "student-flow", image: `${BASE}/imgs/student-flow-diagram.png` },
    { id: "instructor-flow", image: `${BASE}/imgs/instructor-flow-diagram-1.png` },
    { id: "section-review-flow", image: `${BASE}/imgs/instructor-flow-diagram-2.png` },
    { id: "admin-flow", image: `${BASE}/imgs/admin-flow-diagram.png` },
  ],
  comparison: {
    beginning: { type: "image", src: `${BASE}/imgs/begin.png` },
    final: { type: "video", src: `${BASE}/videos/Trailer.mp4` },
  },
  tech: ["Java", "Spring Boot", "React", "MySQL", "Docker"],
  links: {
    repository: "https://github.com/MinhKien17/SEP490_EvidencePilot",
  },
  documents: [
    {
      id: "spec",
      files: [
        {
          id: "project-requirement",
          file: `${BASE}/docs/project-requirement.pdf`,
          size: "171 KB",
        },
      ],
    },
    {
      id: "architecture",
      files: [
        reports.report1,
        reports.report2,
        reports.report3,
        reports.report4,
        reports.report5,
        reports.report6,
        reports.report7,
      ],
    },
    {
      id: "weekly-report",
      files: [
        ...[2, 4, 5, 6, 7, 8, 10, 12].map(meetingRecord),
        reports.recordFinal,
      ],
    },
  ],
  weeks: [
    {
      id: "week-01",
      number: 1,
      evidence: [
        {
          id: "process-week-01",
          file: `${BASE}/docs/process/1/week1.pdf`,
          size: "212 KB",
        },
      ],
    },
    {
      id: "week-02",
      number: 2,
      evidence: [
        {
          id: "process-week-02",
          file: `${BASE}/docs/process/2/week2.pdf`,
          size: "453 KB",
        },
        meetingRecord(2),
      ],
    },
    {
      id: "week-03",
      number: 3,
      evidence: [
        {
          id: "process-week-03",
          file: `${BASE}/docs/process/3/week3.pdf`,
          size: "859 KB",
        },
        reports.report1,
        reports.report2,
      ],
      media: [
        { id: "homepage-screen", type: "video", src: `${BASE}/docs/process/3/homepage-screen.mp4` },
        { id: "student-screen", type: "video", src: `${BASE}/docs/process/3/student-screen.mp4` },
        { id: "instructor-screen", type: "video", src: `${BASE}/docs/process/3/instructor-screen.mp4` },
        { id: "admin-screen", type: "video", src: `${BASE}/docs/process/3/admin-screen.mp4` },
        { id: "review1-note", type: "image", src: `${BASE}/docs/process/3/review1-note.jpg` },
      ],
    },
    {
      id: "week-04",
      number: 4,
      evidence: [meetingRecord(4)],
      media: [
        { id: "student-screen", type: "video", src: `${BASE}/docs/process/4/student-screen.mp4` },
      ],
    },
    {
      id: "week-05",
      number: 5,
      evidence: [meetingRecord(5)],
      media: [
        { id: "prototype-overview", type: "video", src: `${BASE}/docs/process/5/Week5.mp4` },
      ],
    },
    {
      id: "week-06",
      number: 6,
      evidence: [
        {
          id: "process-week-06-review2",
          file: `${BASE}/docs/process/6/review2-note.pdf`,
          size: "60 KB",
        },
        reports.report3,
        reports.report4,
        meetingRecord(6),
      ],
      media: [
        { id: "review2-demo", type: "video", src: `${BASE}/docs/process/6/Week 6.mp4` },
      ],
    },
    {
      id: "week-07",
      number: 7,
      evidence: [meetingRecord(7)],
      media: [
        { id: "prototype-v2", type: "video", src: `${BASE}/docs/process/7/Week7.mp4` },
      ],
    },
    {
      id: "week-08",
      number: 8,
      evidence: [
        {
          id: "process-week-08-ai-report",
          file: `${BASE}/docs/process/8/AI-Workflow-and-Metrics-Summary (1).html`,
          size: "65 KB",
        },
        meetingRecord(8),
      ],
      media: [
        { id: "ui-rework", type: "video", src: `${BASE}/docs/process/8/UI-rework.mp4` },
        { id: "citation-review", type: "video", src: `${BASE}/docs/process/8/Citation-review.mp4` },
        { id: "invite-account", type: "video", src: `${BASE}/docs/process/8/Invite-Account.mp4` },
      ],
    },
    {
      id: "week-09",
      number: 9,
      evidence: [
        {
          id: "process-week-09-review3",
          file: `${BASE}/docs/process/9/Review3-note.pdf`,
          size: "113 KB",
        },
        reports.report7,
        {
          id: "process-week-09-audit",
          file: `${BASE}/docs/process/9/Audit_evidence_pilot_VI.md`,
          size: "17 KB",
        },
        {
          id: "process-week-09-checklist",
          file: `${BASE}/docs/process/9/Demo-Council-Improvement-Checklist.md`,
          size: "29 KB",
        },
        {
          id: "process-week-09-transcript",
          file: `${BASE}/docs/process/9/Transcript.md`,
          size: "16 KB",
        },
      ],
      media: [
        { id: "feedback-guide", type: "video", src: `${BASE}/docs/process/9/Feedback-guide.mp4` },
      ],
    },
    {
      id: "week-10",
      number: 10,
      evidence: [meetingRecord(10)],
      media: [
        { id: "invite-user", type: "video", src: `${BASE}/docs/process/8/Invite-Account.mp4` },
        { id: "websocket-test", type: "video", src: `${BASE}/docs/process/10/websocket-test.mp4` },
        { id: "seeding-data-admin", type: "image", src: `${BASE}/docs/process/10/seeding-data-admin.jpg` },
      ],
    },
    { id: "week-11", number: 11 },
    { id: "week-12", number: 12, evidence: [meetingRecord(12)] },
    {
      id: "week-13",
      number: 13,
      evidence: [
        {
          id: "process-week-13-defense-prep",
          file: `${BASE}/docs/process/13/evidencepilot-defense-prep-final.html`,
          size: "159 KB",
        },
        reports.recordFinal,
      ],
      media: [
        { id: "final-review", type: "video", src: `${BASE}/docs/process/13/final-review.mp4` },
      ],
    },
  ],
};
