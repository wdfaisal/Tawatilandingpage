import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteConfig().siteUrl.replace(/\/+$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
