export type Certification = {
  id: string;
  image: string;
  /** Issue date as YYYY-MM or YYYY-MM-DD. */
  date: string;
  credentialUrl?: string;
  score?: string;
};

/**
 * Ordered for a Java backend role: industry OJT first, then networking and
 * lifecycle/engineering, web fundamentals, delivery, ethics and UX.
 */
export const certifications: Certification[] = [
  {
    id: "ojt-fpt-software-2025",
    image: "/assets/general/certifications/OJT2025.jpg",
    date: "2025-05-11",
    score: "9.2/10",
  },
  {
    id: "computer-communications",
    image: "/assets/general/certifications/computer-communications.jpg",
    date: "2026-07-16",
    credentialUrl:
      "https://coursera.org/verify/specialization/5CQ8G4RFZF5C",
  },
  {
    id: "software-development-lifecycle",
    image:
      "/assets/general/certifications/software-development-lifecycle.jpg",
    date: "2024-11-07",
    credentialUrl:
      "https://coursera.org/share/e2f52ce56665d032083d243afdbc14a0",
  },
  {
    id: "web-design-for-everybody",
    image: "/assets/general/certifications/web-design-for-everybody.jpg",
    date: "2024-10-25",
    credentialUrl:
      "https://coursera.org/verify/specialization/C13RB8K071WG",
  },
  {
    id: "project-management-principles-practices",
    image:
      "/assets/general/certifications/project-management-principles-practices.jpg",
    date: "2026-03-20",
    credentialUrl:
      "https://coursera.org/verify/specialization/C763GCGTGTFS",
  },
  {
    id: "certnexus-ethical-emerging-technologist",
    image:
      "/assets/general/certifications/certnexus-ethical-emerging-technologist.jpg",
    date: "2026-07-17",
    credentialUrl:
      "https://coursera.org/verify/professional-cert/4L88UMPGKLX0",
  },
  {
    id: "user-experience-research-design",
    image:
      "/assets/general/certifications/user-experience-research-design.jpg",
    date: "2026-07-17",
    credentialUrl:
      "https://coursera.org/verify/specialization/FRSY6W6P1FWN",
  },
];
