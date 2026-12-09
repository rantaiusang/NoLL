
import type { MetadataRoute } from "next";

import { navigation } from "@/content/navigation";
import { projects } from "@/content/projects";
import { notes } from "@/content/research";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map((item) => item.href),
    ...projects.map((project) => `/projects/${project.slug}`),
    ...notes.map((note) => `/research/${note.slug}`),
  ];

  const uniquePaths = [...new Set(paths)];

  return uniquePaths.map((path) => {
    const normalizedPath = path.startsWith("/")
      ? path
      : `/${path}`;

    return {
      url:
        normalizedPath === "/"
          ? siteUrl
          : `${siteUrl}${normalizedPath}`,
    };
  });
}
