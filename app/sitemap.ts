import type { MetadataRoute } from "next";
import { LESSONS } from "./data/lessons";
import { SITE_URL } from "./data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/lessons", "/about", "/contact", "/privacy", "/terms"];

  return [
    ...staticPages.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date("2026-07-22"),
      changeFrequency: path === "" ? ("daily" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.6,
    })),
    ...LESSONS.map((lesson) => ({
      url: `${SITE_URL}${lesson.path}`,
      lastModified: new Date(lesson.publishedAt),
      changeFrequency: "never" as const,
      priority: 0.9,
    })),
  ];
}

