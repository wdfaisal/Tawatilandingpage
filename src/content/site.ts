import type { Locale } from "./types";

export type SocialKey = "facebook" | "instagram" | "x" | "youtube";

export interface SocialLink {
  key: SocialKey;
  href: string;
}

export interface SiteConfig {
  siteUrl: string;
  /** TAWATI platform / app sign-in URL. Empty until the platform is public. */
  platformUrl: string;
  /** Deep link to the donations area. Empty until available. */
  donateUrl: string;
  androidUrl: string;
  iosUrl: string;
  contactEmail: string;
  social: SocialLink[];
  /** Backend base URL used server-side for the news feed. */
  apiUrl: string;
}

function cleanUrl(value: string | undefined): string {
  const v = (value ?? "").trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  return "";
}

function cleanEmail(value: string | undefined): string {
  const v = (value ?? "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? v : "";
}

export function getSiteConfig(): SiteConfig {
  const social: SocialLink[] = [];
  const fb = cleanUrl(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK);
  const ig = cleanUrl(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM);
  const x = cleanUrl(process.env.NEXT_PUBLIC_SOCIAL_X);
  const yt = cleanUrl(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE);
  if (fb) social.push({ key: "facebook", href: fb });
  if (ig) social.push({ key: "instagram", href: ig });
  if (x) social.push({ key: "x", href: x });
  if (yt) social.push({ key: "youtube", href: yt });

  return {
    siteUrl: cleanUrl(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000",
    platformUrl: cleanUrl(process.env.NEXT_PUBLIC_PLATFORM_URL),
    donateUrl: cleanUrl(process.env.NEXT_PUBLIC_DONATE_URL),
    androidUrl: cleanUrl(process.env.NEXT_PUBLIC_ANDROID_STORE_URL),
    iosUrl: cleanUrl(process.env.NEXT_PUBLIC_IOS_STORE_URL),
    contactEmail: cleanEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    social,
    apiUrl: cleanUrl(process.env.TAWATI_API_URL),
  };
}

export function absoluteUrl(path: string, siteUrl: string): string {
  try {
    return new URL(path, siteUrl).toString();
  } catch {
    return path;
  }
}

/** Twitter/X handles sometimes are configured without the `@`. */
export function socialLabel(key: SocialKey, locale: Locale): string {
  switch (key) {
    case "facebook":
      return locale === "ar" ? "فيسبوك" : "Facebook";
    case "instagram":
      return locale === "ar" ? "إنستغرام" : "Instagram";
    case "x":
      return locale === "ar" ? "منصة X" : "X";
    case "youtube":
      return locale === "ar" ? "يوتيوب" : "YouTube";
  }
}
