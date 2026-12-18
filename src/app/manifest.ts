import type { MetadataRoute } from "next";
import { getDictionary } from "@/content/dictionary";

export default function manifest(): MetadataRoute.Manifest {
  const dict = getDictionary("ar");
  return {
    name: dict.meta.siteName,
    short_name: "تواتي",
    description: dict.meta.description,
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f8f7f2",
    theme_color: "#0a4865",
    icons: [
      {
        src: "/brand/tawati-app-icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/tawati-app-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/tawati-app-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
