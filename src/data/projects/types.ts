export type ProjectDocumentFile = {
  id: string;
  /** Path under /public. */
  file: string;
  size?: string;
};

export type ProjectDocument = {
  id: string;
  /** Single-file shortcut under /public. */
  file?: string;
  /** Multi-file collection opened inside the document viewer modal. */
  files?: ProjectDocumentFile[];
};

export type ProjectMedia = {
  id?: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  /** Optional playback stop/loop time in seconds (e.g. to trim a trailing clip). */
  endTime?: number;
};

export type ProjectWeek = {
  id: string;
  number: number;
  /** Documents produced that week. Titles resolve from `documentFiles.<id>`. */
  evidence?: ProjectDocumentFile[];
  /** Video or image proof for the week. Titles resolve from `weeks.<id>.media.<id>`. */
  media?: ProjectMedia[];
};

export type ProjectComparison = {
  beginning: ProjectMedia;
  final: ProjectMedia;
};

export type ProjectDiagram = {
  id: string;
  image: string;
};

export type ProjectHeroImage = {
  src: string;
  fit?: "cover" | "contain";
  size?: "default" | "lg";
};

export type Project = {
  id: string;
  thumbnail: string;
  diagrams?: ProjectDiagram[];
  comparison?: ProjectComparison;
  heroImage?: ProjectHeroImage;
  tech: string[];
  links: {
    repository?: string;
    secondaryRepository?: string;
    live?: string;
    figma?: string;
    facebook?: string;
    instagram?: string;
  };
  documents: ProjectDocument[];
  weeks: ProjectWeek[];
};
