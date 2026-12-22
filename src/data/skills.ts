export type Skill = {
  id: string;
  /** Optional path under /public. Falls back to a monogram tile when omitted. */
  icon?: string;
};

export const skills: Skill[] = [
  { id: "java", icon: "/assets/general/skills/java.svg" },
  { id: "spring-boot", icon: "/assets/general/skills/spring-boot.svg" },
  { id: "csharp", icon: "/assets/general/skills/csharp.svg" },
  { id: "mysql", icon: "/assets/general/skills/mysql.svg" },
  { id: "react", icon: "/assets/general/skills/react.svg" },
  { id: "nodejs", icon: "/assets/general/skills/nodejs.svg" },
  { id: "docker", icon: "/assets/general/skills/docker.svg" },
  { id: "git", icon: "/assets/general/skills/git.svg" },
  { id: "figma", icon: "/assets/general/skills/figma.svg" },
  { id: "postgresql", icon: "/assets/general/skills/postgresql.svg" },
  { id: "tailwind-css", icon: "/assets/general/skills/tailwind-css.svg" },
];
