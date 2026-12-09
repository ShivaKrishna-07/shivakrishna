export type ExperienceItem = {
  id: string;
  title: string;
  company: string;
  href: string;
  logo: string;
  dates: { start: string; end: string };
  location: string;
  product: string;
  productHref?: string;
  summary: string;
  highlights: string[];
};

// Resume-backed, reverse chronological experience.
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "repeatless",
    title: "AI Automation Developer",
    company: "Repeatless",
    href: "https://www.repeatless.in/",
    logo: "/experience/repeatless.png",
    dates: { start: "Oct 2026", end: "Nov 2026" },
    location: "Remote",
    product: "Marketing automation",
    summary: "Built AI-led marketing workflows from business research through content production, quality checks and publishing.",
    highlights: [
      "Automated research, content planning, image and video generation, quality checks and publishing across six social platforms.",
      "Automated Meta Ads campaign setup, monitoring, budget optimization and lead capture using performance feedback.",
      "Added AI usage tracking and budget controls to keep generation costs visible across workflows.",
    ],
  },
  {
    id: "zupertech",
    title: "Software Developer Intern",
    company: "Zuper Tech Ltd",
    href: "https://ophiz.com/",
    logo: "/experience/ophiz.png",
    dates: { start: "Dec 2025", end: "Sep 2026" },
    location: "Remote",
    product: "Ophiz · HRM & monitoring",
    productHref: "https://ophiz.com/",
    summary: "Improved the HR platform’s attendance and reporting workflows, and built monitoring tools for large system fleets.",
    highlights: [
      "Moved attendance photo uploads to presigned AWS S3 URLs, reducing backend traffic by 1 GB per day for 10,000+ daily users.",
      "Compressed attendance images to 100 KB, reducing daily storage use by 9 GB.",
      "Cut a MongoDB aggregation API from 5 seconds to 800 milliseconds and improved indexed filtering and pagination.",
      "Built real-time logs and metrics for a monitoring platform covering 300+ systems.",
    ],
  },
  {
    id: "scroll",
    title: "Full Stack Developer Intern",
    company: "Scroll Inc",
    href: "https://scrolling.in/",
    logo: "/experience/scroll.png",
    dates: { start: "Sep 2025", end: "Nov 2025" },
    location: "Remote",
    product: "Scroll marketplace",
    productHref: "https://scrolling.in/",
    summary: "Worked across the seller experience, from catalog and inventory management to order operations and APIs.",
    highlights: [
      "Built a seller dashboard for products, inventory, pricing, and orders, supporting 50+ active sellers.",
      "Reduced initial page load time with lazy loading, memoization and API batching.",
      "Designed product, authentication and order APIs, reducing API response times by 40%.",
    ],
  },
];
