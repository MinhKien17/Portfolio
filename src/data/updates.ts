export type UpdateCategory = "skill" | "activity" | "milestone";

export type UpdateGalleryItem = {
  id: string;
  src: string;
  aspect?: "portrait" | "landscape";
};

export type UpdateCodeFile = {
  id: string;
  label: string;
  path: string;
};

export type Update = {
  id: string;
  /** ISO date, YYYY-MM-DD or YYYY-MM. */
  date: string;
  category: UpdateCategory;
  /** Optional cover image under /public/assets/updates, shown in the card frame. */
  image?: string;
  /** Optional additional preview images displayed side-by-side in the card frame. */
  cardImages?: string[];
  /** How the card preview image fits inside its frame. */
  imageFit?: "cover" | "contain";
  /** Key technologies or concepts demonstrated in this update. */
  tech?: string[];
  /** Optional external links (e.g. GitHub repository). */
  links?: {
    repository?: string;
  };
  /** Curated screenshots opened in the lightbox viewer. */
  gallery?: UpdateGalleryItem[];
  /** Optional local source files previewed inline in a tabbed code viewer. */
  codeFiles?: UpdateCodeFile[];
};

const ANDROID_BASE = "/assets/updates/mobile-testing";
const UNITY_BASE = "/assets/updates/unity-game";

export const updates: Update[] = [
  {
    id: "android-semizalo",
    date: "2025-11",
    category: "skill",
    image: `${ANDROID_BASE}/images/image9.png`,
    cardImages: [
      `${ANDROID_BASE}/images/image1.png`,
      `${ANDROID_BASE}/images/image9.png`,
    ],
    imageFit: "contain",
    tech: ["Android", "Java", "SQLite", "XML", "RecyclerView"],
    gallery: [
      {
        id: "architecture-java",
        src: `${ANDROID_BASE}/images/image1.png`,
        aspect: "portrait",
      },
      {
        id: "architecture-res",
        src: `${ANDROID_BASE}/images/image8.png`,
        aspect: "portrait",
      },
      {
        id: "screen-chats",
        src: `${ANDROID_BASE}/images/image7.png`,
        aspect: "portrait",
      },
      {
        id: "screen-create",
        src: `${ANDROID_BASE}/images/image2.png`,
        aspect: "portrait",
      },
      {
        id: "screen-dialog",
        src: `${ANDROID_BASE}/images/image10.png`,
        aspect: "portrait",
      },
      {
        id: "screen-timeline",
        src: `${ANDROID_BASE}/images/image9.png`,
        aspect: "portrait",
      },
      {
        id: "screen-detail",
        src: `${ANDROID_BASE}/images/image6.png`,
        aspect: "portrait",
      },
    ],
    codeFiles: [
      {
        id: "manager-dao",
        label: "database/ManagerDAO.java",
        path: `${ANDROID_BASE}/code/database/ManagerDAO.txt`,
      },
      {
        id: "database-helper",
        label: "database/DatabaseHelper.java",
        path: `${ANDROID_BASE}/code/database/DatabaseHelper.txt`,
      },
      {
        id: "constants",
        label: "utils/Constants.java",
        path: `${ANDROID_BASE}/code/utils/Constants.txt`,
      },
      {
        id: "app-executors",
        label: "utils/AppExecutors.java",
        path: `${ANDROID_BASE}/code/utils/AppExecutors.txt`,
      },
      {
        id: "create-group",
        label: "ui/CreateGroupActivity.java",
        path: `${ANDROID_BASE}/code/ui/CreateGroupActivity.txt`,
      },
      {
        id: "group-timeline",
        label: "ui/GroupTimelineActivity.java",
        path: `${ANDROID_BASE}/code/ui/GroupTimelineActivity.txt`,
      },
      {
        id: "group-detail",
        label: "ui/GroupDetailActivity.java",
        path: `${ANDROID_BASE}/code/ui/GroupDetailActivity.txt`,
      },
      {
        id: "main-activity",
        label: "ui/MainActivity.java",
        path: `${ANDROID_BASE}/code/ui/MainActivity.txt`,
      },
    ],
  },
  {
    id: "unity-hero-adventure",
    date: "2025-07-09",
    category: "skill",
    image: `${UNITY_BASE}/images/image5.png`,
    imageFit: "cover",
    tech: ["C#", "Unity 6", "2D Physics", "Animator", "Firebase"],
    links: {
      repository: "https://github.com/MinhKien17/GroupProject_PRU212",
    },
    gallery: [
      {
        id: "hitbox-timeline",
        src: `${UNITY_BASE}/images/image1.png`,
        aspect: "landscape",
      },
      {
        id: "hit-feedback",
        src: `${UNITY_BASE}/images/image5.png`,
        aspect: "landscape",
      },
      {
        id: "level-dungeon",
        src: `${UNITY_BASE}/images/image7.png`,
        aspect: "landscape",
      },
      {
        id: "level-hell",
        src: `${UNITY_BASE}/images/image3.png`,
        aspect: "landscape",
      },
      {
        id: "boss-aegis",
        src: `${UNITY_BASE}/images/image4.png`,
        aspect: "landscape",
      },
      {
        id: "boss-phases",
        src: `${UNITY_BASE}/images/image2.png`,
        aspect: "landscape",
      },
    ],
  },
];

export const sortedUpdates: Update[] = [...updates].sort((a, b) =>
  b.date.localeCompare(a.date),
);
