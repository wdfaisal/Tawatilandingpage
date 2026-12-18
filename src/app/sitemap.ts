import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteConfig().siteUrl.replace(/\/+$/, "");
  const lastModified = new Date();

  const routes = [
    { ar: "/", en: "/en", priority: 1, changeFrequency: "weekly" as const },
    { ar: "/privacy", en: "/en/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { ar: "/terms", en: "/en/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.flatMap((route) => {
    const languages = { ar: `${base}${route.ar}`, en: `${base}${route.en}` };
    return [
      {
        url: `${base}${route.ar}`,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages },
      },
      {
        url: `${base}${route.en}`,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages },
      },
    ];
  });
}
