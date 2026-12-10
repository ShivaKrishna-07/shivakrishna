export type ProjectScreenshot = {
  src: string;
  alt: string;
  label: string;
};

export type ProjectTechnology = {
  name: string;
  logo?: string;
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
  technologies: ProjectTechnology[];
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "prodo",
    name: "Prodo",
    category: "AI marketing operations",
    short: "A marketing team, running as software.",
    description: "Plans, creates, and publishes social media posts for a business.",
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
      "Learns about a business and its products to create relevant posts.",
      "Plans a week of posts for **six social platforms**.",
      "Creates image ads, carousel posts, and short videos.",
      "Checks posts for quality before they are ready to publish.",
      "Lets teams review posts or publish them automatically on a schedule.",
      "Uses post results to help plan better content for the next week.",
      "Tracks AI usage and lets teams set monthly spending limits.",
      "Keeps each business’s accounts and content separate and private.",
      "A topic heatmap shows which subjects appear most often in past papers.",
      "A study planner uses available time to prioritize high-mark topics and track exam coverage.",
      "Jump to the lecture moment that explains a question, and get handwritten answers checked.",
      "Prof Mode asks likely exam questions aloud for spoken practice.",
    ],
    technologies: [
      { name: "Next.js", logo: "/logos/nextdotjs.svg" },
      { name: "React", logo: "/icons/reactjs.svg" },
      { name: "TypeScript", logo: "/icons/typescript.svg" },
      { name: "Tailwind CSS", logo: "/icons/tailwindcss.svg" },
      { name: "TanStack Query", logo: "/logos/tanstack.svg" },
      { name: "Zustand" },
      { name: "Supabase", logo: "/logos/supabase.svg" },
      { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
      { name: "pgvector", logo: "/logos/postgresql.svg" },
      { name: "Cloudflare R2", logo: "/logos/cloudflare.svg" },
      { name: "OpenAI", logo: "/logos/openai.svg" },
      { name: "ElevenLabs", logo: "/logos/elevenlabs.svg" },
      { name: "Zod", logo: "/logos/zod.svg" },
      { name: "Resend", logo: "/logos/resend.svg" },
      { name: "Vercel", logo: "/logos/vercel.svg" },
      { name: "Docker", logo: "/icons/docker.svg" },
      { name: "Inngest", logo: "/logos/inngest.svg" },
      { name: "Remotion", logo: "/logos/remotion.svg" },
      { name: "Twelve Labs", logo: "/logos/twelvelabs.svg" },
      { name: "ScrapeCreators", logo: "/logos/scrapecreators.svg" },
      { name: "Satori" },
      { name: "Kie, Firecrawl and Zernio" },
    ],
  },
  {
    id: "prep",
    name: "Prep",
    category: "AI study workspace",
    short: "A clearer way to prepare for exams.",
    description: "AI study support helps students plan revision and work through course questions, with past-paper analysis to spot recurring exam topics.",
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
      "Builds a study plan around available time, prioritizes high-mark topics, and tracks exam coverage.",
      "The study chatbot uses **RAG** and **Elasticsearch** to find answers across notes, the syllabus, and PYQs.",
      "Runs spoken quizzes on likely questions and reviews students’ answers.",
      "Finds repeated questions across **2–10 past papers** and highlights common short and high-mark topics.",
      "Checks **handwritten answers** and shows students what is missing.",
      "Shows a syllabus heatmap so students can see which topics appear most often.",
      "Jumps from a question to the lecture segment that explains it.",
    ],
    technologies: [
      { name: "Next.js", logo: "/logos/nextdotjs.svg" },
      { name: "React", logo: "/icons/reactjs.svg" },
      { name: "TypeScript", logo: "/icons/typescript.svg" },
      { name: "Tailwind CSS", logo: "/icons/tailwindcss.svg" },
      { name: "MongoDB", logo: "/icons/mongodb.svg" },
      { name: "Node.js", logo: "/icons/nodejs.svg" },
      { name: "Google Drive API", logo: "/logos/google.svg" },
      { name: "Gemini", logo: "/logos/gemini.svg" },
      { name: "Clerk", logo: "/logos/clerk.svg" },
      { name: "pdf.js" },
      { name: "Tesseract.js" },
      { name: "Zustand" },
    ],
  },
  {
    id: "instant",
    name: "Instant",
    category: "Real-time communication",
    short: "A conversation that keeps its momentum.",
    description: "A chat app with voice and video calls, unread summaries, live translation, call recaps, and shared plans.",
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
      "Includes one-to-one **voice calls** and **video calls** using WebRTC.",
      "Removes pauses and **background noise** from voice notes and adds a short summary.",
      "Translates chat messages and shows **live captions** during calls.",
      "Summarizes what people missed in **unread chats**.",
      "After a call, shows the **decisions** and who will do each task.",
      "Helps everyone choose a plan by **voting in the chat**.",
      "Lets people **hold to record** a quick voice message and release to send it.",
      "Supports **text, image, audio, and video messages**.",
    ],
    technologies: [
      { name: "Next.js", logo: "/logos/nextdotjs.svg" },
      { name: "React", logo: "/icons/reactjs.svg" },
      { name: "Node.js", logo: "/icons/nodejs.svg" },
      { name: "Express", logo: "/logos/express.svg" },
      { name: "Socket.IO", logo: "/logos/socketio.svg" },
      { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
      { name: "WebRTC", logo: "/logos/webrtc.svg" },
      { name: "Cloudinary", logo: "/logos/cloudinary.svg" },
      { name: "Framer Motion", logo: "/logos/framer.svg" },
      { name: "Google OAuth", logo: "/logos/google.svg" },
      { name: "MediaRecorder API" },
      { name: "WaveSurfer" },
    ],
  },
  {
    id: "automail",
    name: "Auto Mail",
    category: "AI email workspace",
    short: "Make a busy inbox easier to act on.",
    description: "Helps people sort Gmail, understand long threads, and find answers in their inbox.",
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
      "Organizes Gmail messages into **six categories**.",
      "Summarizes long conversations and drafts replies.",
      "Searches email by meaning, even when the wording differs.",
      "A morning brief summarizes the day’s important email and reads it aloud.",
      "Follow-up reminders track replies and prepare a draft response.",
      "A job board tracks applications, and bill alerts flag upcoming charges.",
      "Finds follow-ups and useful details across connected messages.",
    ],
    technologies: [
      { name: "Next.js", logo: "/logos/nextdotjs.svg" },
      { name: "React", logo: "/icons/reactjs.svg" },
      { name: "TypeScript" },
      { name: "Node.js", logo: "/icons/nodejs.svg" },
      { name: "Express", logo: "/logos/express.svg" },
      { name: "Gmail API", logo: "/logos/gmail.svg" },
      { name: "Gemini", logo: "/logos/gemini.svg" },
      { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
      { name: "pgvector", logo: "/logos/postgresql.svg" },
      { name: "TanStack Query", logo: "/logos/tanstack.svg" },
      { name: "Zustand" },
      { name: "Google OAuth", logo: "/logos/google.svg" },
    ],
  },
];
