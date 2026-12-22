export type SocialId = "github" | "linkedin";

export type SocialLink = {
  id: SocialId;
  url: string;
};

export type ResumeVersionId = "en" | "vi";

export type ResumeVersion = {
  id: ResumeVersionId;
  file: string;
  downloadName: string;
};

export const profile = {
  email: "minhkien1605@gmail.com",
  photo: "/assets/general/profile/profile-img.png",
  heroPortrait: "/assets/general/profile/Kien.png",
  resumes: [
    {
      id: "en",
      file: "/assets/general/profile/CV_en.pdf",
      downloadName: "Doan_Minh_Kien_CV_EN.pdf",
    },
    {
      id: "vi",
      file: "/assets/general/profile/CV_vi.pdf",
      downloadName: "Doan_Minh_Kien_CV_VI.pdf",
    },
  ] satisfies ResumeVersion[],
  socials: [
    { id: "github", url: "https://github.com/MinhKien17" },
    { id: "linkedin", url: "https://www.linkedin.com/in/minh-kien-doan-bb4b1a334" },
  ] satisfies SocialLink[],
  facts: ["location", "focus", "availability"],
};
