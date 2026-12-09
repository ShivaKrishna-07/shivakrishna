export type ProjectScreenshot = {
  src: string;
  alt: string;
  label: string;
};

export type FeaturedProject = {
  id: string;
  name: string;
  category: string;
  short: string;
  description: string;
  logo: string;
  liveUrl: string;
  videoUrl: string;
  previewUrl: string;
  screenshots: ProjectScreenshot[];
  highlights: string[];
  signals: string[];
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "prodo",
    name: "Prodo",
    category: "AI marketing operations",
    short: "A marketing team, running as software.",
    description:
      "A product-aware system that researches a brand, creates social content and runs its weekly publishing workflow.",
    logo: "/projects/prodo-logo.svg",
    liveUrl: "https://getprodo.vercel.app/",
    videoUrl: "/projects/prodo-demo.mp4",
    previewUrl: "/projects/previews/prodo-preview.mp4",
    screenshots: [
      {
        src: "/projects/prodo-view-1.png",
        alt: "Prodo social account integrations and brand setup screen",
        label: "Connected channels",
      },
      {
        src: "/projects/prodo-view-2.png",
        alt: "Prodo weekly autopilot schedule and publishing controls",
        label: "Weekly autopilot",
      },
      {
        src: "/projects/prodo-view-3.png",
        alt: "Prodo performance dashboard for published social content",
        label: "Performance overview",
      },
      {
        src: "/projects/prodo-view-4.png",
        alt: "Prodo campaign credit and usage breakdown",
        label: "Usage breakdown",
      },
    ],
    highlights: [
      "Researches a brand and its products before creating content.",
      "Plans, creates and publishes a week of social posts.",
      "Coordinates specialist AI agents across six social platforms.",
    ],
    signals: ["10 specialist agents", "6 social platforms", "Weekly publishing"],
  },
  {
    id: "prep",
    name: "Prep",
    category: "AI study workspace",
    short: "A clearer way to prepare for exams.",
    description:
      "An academic workspace that brings course material together and helps students turn past papers into a focused study plan.",
    logo: "/projects/prep-logo.png",
    liveUrl: "https://preph.vercel.app/",
    videoUrl: "/projects/prep-demo.mp4",
    previewUrl: "/projects/previews/prep-preview.mp4",
    screenshots: [
      {
        src: "/projects/prep-view-1.png",
        alt: "Prep subject workspace with study resources and course navigation",
        label: "Subject workspace",
      },
      {
        src: "/projects/prep-view-2.png",
        alt: "Prep study planner ranking exam topics by marks and priority",
        label: "Focused study plan",
      },
      {
        src: "/projects/prep-view-3.png",
        alt: "Prep previous question paper analysis with repeated topic insights",
        label: "Past-paper analysis",
      },
      {
        src: "/projects/prep-view-4.png",
        alt: "Prep professor mode with a live spoken study session",
        label: "Professor mode",
      },
    ],
    highlights: [
      "Keeps notes, syllabus, past papers and lectures together by subject.",
      "Finds repeated questions and high-value topics in past papers.",
      "Adds an AI study chat and spoken professor mode.",
    ],
    signals: ["JNTUH + VBIT", "9 branches", "2–10 paper analysis"],
  },
  {
    id: "instant",
    name: "Instant",
    category: "Real-time communication",
    short: "A conversation that keeps its momentum.",
    description:
      "A real-time messaging app with voice and video calls, media sharing and delivery states built into the conversation.",
    logo: "/projects/instant-logo.png",
    liveUrl: "https://instant-cyan-psi.vercel.app/",
    videoUrl: "/projects/instant-demo.mp4",
    previewUrl: "/projects/previews/instant-preview.mp4",
    screenshots: [
      {
        src: "/projects/instant-view-1.png",
        alt: "Instant real-time conversation view with message history",
        label: "Live conversation",
      },
      {
        src: "/projects/instant-view-2.png",
        alt: "Instant voice note player with waveform and playback progress",
        label: "Voice notes",
      },
      {
        src: "/projects/instant-view-3.png",
        alt: "Instant call experience with live communication controls",
        label: "Live calls",
      },
      {
        src: "/projects/instant-view-4.png",
        alt: "Instant chat list with active conversations and message states",
        label: "Live conversations",
      },
    ],
    highlights: [
      "Delivers one-to-one messages with sent, delivered and read states.",
      "Supports voice notes, photos and browser-to-browser calls.",
      "Keeps presence and in-chat search in sync in real time.",
    ],
    signals: ["Socket.IO", "WebRTC calls", "Live presence"],
  },
  {
    id: "automail",
    name: "Auto Mail",
    category: "AI email workspace",
    short: "Make a busy inbox easier to act on.",
    description:
      "An AI email workspace that sorts Gmail, summarizes long threads and answers inbox questions with links back to their source.",
    logo: "/projects/automail-logo.svg",
    liveUrl: "https://automaill.vercel.app/",
    videoUrl: "/projects/automail-demo.mp4",
    previewUrl: "/projects/previews/automail-preview.mp4",
    screenshots: [
      {
        src: "/projects/automail-view-1.png",
        alt: "Auto Mail inbox summary with extracted next actions",
        label: "Inbox brief",
      },
      {
        src: "/projects/automail-view-2.png",
        alt: "Auto Mail AI-generated follow-up reminder in a message thread",
        label: "Follow-up drafting",
      },
      {
        src: "/projects/automail-view-3.png",
        alt: "Auto Mail AI search answer with a source email citation",
        label: "Source-backed search",
      },
      {
        src: "/projects/automail-view-4.png",
        alt: "Auto Mail review and approval activity before sending or deleting email",
        label: "Human approval",
      },
    ],
    highlights: [
      "Syncs Gmail and sorts messages into six useful categories.",
      "Summarizes threads and drafts replies with conversation context.",
      "Answers inbox questions with citations to the source email.",
    ],
    signals: ["6 smart folders", "768-value embeddings", "Source citations"],
  },
];
