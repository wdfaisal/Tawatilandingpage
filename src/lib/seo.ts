import type { Metadata } from "next";
import { getDictionary, localePath } from "@/content/dictionary";
import { brand } from "@/content/media";
import { absoluteUrl, getSiteConfig } from "@/content/site";
import type { Locale } from "@/content/types";

const localeLabel: Record<Locale, string> = { ar: "تواتي", en: "TAWATI" };

function alternates(path: "/" | "/privacy" | "/terms", siteUrl: string, locale: Locale) {
  const arPath = path === "/" ? "/" : path;
  const enPath = path === "/" ? "/en" : `/en${path}`;
  return {
    canonical: absoluteUrl(localePathOf(path, locale), siteUrl),
    languages: {
      ar: absoluteUrl(arPath, siteUrl),
      en: absoluteUrl(enPath, siteUrl),
      "x-default": absoluteUrl(arPath, siteUrl),
    },
  };
}

function localePathOf(path: "/" | "/privacy" | "/terms", locale: Locale) {
  return localePath(locale, path);
}

/** Metadata for a localized top-level page. */
export function buildMetadata(locale: Locale, path: "/" | "/privacy" | "/terms" = "/"): Metadata {
  const dict = getDictionary(locale);
  const config = getSiteConfig();
  const isHome = path === "/";
  // Non-home pages return the bare page title so the root layout's
  // `%s | brand` template is applied exactly once by Next.
  const pageTitle = path === "/privacy" ? dict.legal.privacy.title : dict.legal.terms.title;
  const title = isHome ? dict.meta.title : pageTitle;
  const description = isHome
    ? dict.meta.description
    : path === "/privacy"
      ? dict.legal.privacy.description
      : dict.legal.terms.description;
  const canonical = absoluteUrl(localePath(locale, path), config.siteUrl);
  const ogImage = absoluteUrl(brand.ogImage, config.siteUrl);
  const alt = alternates(path, config.siteUrl, locale);

  return {
    metadataBase: new URL(config.siteUrl),
    title: isHome ? { default: title, template: `%s | ${localeLabel[locale]}` } : title,
    description,
    keywords: dict.meta.keywords,
    applicationName: dict.meta.siteName,
    authors: [{ name: dict.meta.siteName }],
    creator: dict.meta.siteName,
    publisher: dict.meta.siteName,
    category: "community",
    alternates: { canonical: isHome ? canonical : alt.canonical, languages: alt.languages },
    openGraph: {
      type: "website",
      siteName: dict.meta.siteName,
      title,
      description,
      url: canonical,
      locale: dict.meta.ogLocale,
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_SD"],
      images: [{ url: ogImage, width: 1200, height: 630, alt: dict.meta.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage, alt: dict.meta.ogImageAlt }],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.png", type: "image/png", sizes: "256x256" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/manifest.webmanifest",
    robots: isHome
      ? {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
        }
      : { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

/** Structured data (WebSite + Organization) describing TAWATI. */
export function buildJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  const config = getSiteConfig();
  const base = config.siteUrl.replace(/\/+$/, "");
  const orgId = `${base}/#organization`;
  const siteId = `${base}/#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteId,
        url: `${base}/`,
        name: dict.meta.siteName,
        description: dict.meta.description,
        inLanguage: ["ar", "en"],
        publisher: { "@id": orgId },
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: dict.meta.siteName,
        alternateName: ["تواتي", "TAWATI"],
        url: `${base}/`,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(brand.appIcon, config.siteUrl),
          width: 512,
          height: 512,
        },
        description: dict.meta.description,
        areaServed: { "@type": "Place", name: "Tuti Island, Khartoum, Sudan" },
        knowsLanguage: ["ar", "en"],
      },
    ],
  };
}
