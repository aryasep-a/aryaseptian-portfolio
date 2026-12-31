import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

const base = "https://aryaseptian.my.id";
const updated = new Date("2026-12-27T00:00:00.000Z");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/work",
    "/journey",
    "/notes",
    "/manual",
    "/lab",
    "/contact",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route === "" ? "/" : `${route}/`}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    {
      url: `${base}/llms.txt`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    ...projects.map((project) => ({
      url: `${base}/work/${project.slug}/`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}