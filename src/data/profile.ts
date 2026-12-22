export type SocialId = "github" | "linkedin";

export type SocialLink = {
  id: SocialId;
  url: string;
};

export const profile = {
  email: "minhkien1605@gmail.com",
  photo: "/assets/general/profile/profile-img.png",
  heroPortrait: "/assets/general/profile/Kien.png",
  resume: "/assets/general/profile/cv-placeholder.pdf",
  socials: [
    { id: "github", url: "https://github.com/MinhKien17" },
    { id: "linkedin", url: "https://www.linkedin.com/in/minh-kien-doan-bb4b1a334" },
  ] satisfies SocialLink[],
  facts: ["location", "focus", "availability"],
};
