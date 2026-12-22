import type { Project, ProjectDocumentFile } from "./types";

const BASE = "/assets/projects/kos";
const IMG = `${BASE}/docs/images`;

const files = {
  srdDocument: {
    id: "srd-document",
    file: `${BASE}/docs/CopyofKOSJapan_SRDDocument.html`,
    size: "295 KB",
  },
  presentationDeck: {
    id: "presentation-deck",
    file: `${BASE}/docs/KOS Japan Presentation.pdf`,
    size: "3.2 MB",
  },
  projectTracking: {
    id: "project-tracking",
    file: `${BASE}/docs/project-tracking.html`,
    size: "22 KB",
  },
} satisfies Record<string, ProjectDocumentFile>;

export const kosJapan: Project = {
  id: "kos-japan",
  thumbnail: `${BASE}/imgs/cover.png`,
  heroImage: {
    src: `${IMG}/image6.png`,
    fit: "cover",
    size: "lg",
  },
  diagrams: [
    { id: "context-diagram", image: `${IMG}/image5.png` },
    { id: "business-process", image: `${IMG}/image12.png` },
    { id: "state-transition", image: `${IMG}/image14.png` },
    { id: "screen-flow", image: `${IMG}/image2.png` },
    { id: "conceptual-erd", image: `${IMG}/image1.png` },
    { id: "database-schema", image: `${IMG}/image8.png` },
  ],
  tech: [
    "Java",
    "Spring Boot",
    "React",
    "PostgreSQL",
    "PayPal",
    "AWS",
    "Docker",
  ],
  links: {
    repository: "https://github.com/anhnhse173545/KOSJapan",
  },
  documents: [
    {
      id: "specification",
      files: [files.srdDocument],
    },
    {
      id: "presentation",
      files: [files.presentationDeck],
    },
    {
      id: "tracking",
      files: [files.projectTracking],
    },
  ],
  weeks: [
    {
      id: "stage-01",
      number: 1,
      evidence: [files.srdDocument, files.projectTracking],
      media: [
        { id: "context-diagram", type: "image", src: `${IMG}/image5.png` },
        { id: "business-process", type: "image", src: `${IMG}/image12.png` },
      ],
    },
    {
      id: "stage-02",
      number: 2,
      evidence: [files.projectTracking],
      media: [
        { id: "database-schema", type: "image", src: `${IMG}/image8.png` },
        { id: "ui-trip-request", type: "image", src: `${IMG}/image6.png` },
        { id: "ui-farm-management", type: "image", src: `${IMG}/image10.png` },
      ],
    },
    {
      id: "stage-03",
      number: 3,
      media: [
        { id: "ui-requested-tours", type: "image", src: `${IMG}/image15.png` },
        { id: "ui-booking-management", type: "image", src: `${IMG}/image7.png` },
        { id: "ui-my-trip", type: "image", src: `${IMG}/image9.png` },
        { id: "ui-my-koi", type: "image", src: `${IMG}/image3.png` },
      ],
    },
    {
      id: "stage-04",
      number: 4,
      evidence: [files.srdDocument],
      media: [
        { id: "ui-fish-orders", type: "image", src: `${IMG}/image4.png` },
        { id: "ui-delivery-prepare", type: "image", src: `${IMG}/image11.png` },
        { id: "state-transition", type: "image", src: `${IMG}/image14.png` },
      ],
    },
    {
      id: "stage-05",
      number: 5,
      evidence: [files.presentationDeck, files.projectTracking],
      media: [
        { id: "screen-flow", type: "image", src: `${IMG}/image2.png` },
      ],
    },
  ],
};
