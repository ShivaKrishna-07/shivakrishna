import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS } from "@/data/projects";

const siteUrl = "https://shivakrishna.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...FEATURED_PROJECTS.map(({ id }) => ({
      url: `${siteUrl}/${id}/demo`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/resume.pdf`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
