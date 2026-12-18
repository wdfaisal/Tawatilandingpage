import type { Locale } from "@/content/types";

/** A news item normalised from the optional TAWATI backend (`GET /api/v1/news`). */
export interface LiveNewsItem {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  image: string;
  date: string;
  dateIso: string;
}

interface RawNews {
  _id?: string;
  id?: string;
  type?: string;
  title?: string;
  content?: string;
  image?: string;
  published_at?: string;
  created_at?: string;
}

const TYPE_LABELS: Record<string, { ar: string; en: string }> = {
  general: { ar: "عام", en: "General" },
  important: { ar: "مهم", en: "Important" },
  social_occasion: { ar: "مناسبة اجتماعية", en: "Community occasion" },
  admin_alert: { ar: "تنبيه", en: "Notice" },
  platform_announcement: { ar: "إعلان المنصة", en: "Platform announcement" },
};

function formatDate(value: string | undefined, locale: Locale, timeZone: string): { label: string; iso: string } {
  if (!value) return { label: "", iso: "" };
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return { label: "", iso: "" };
  try {
    const label = new Intl.DateTimeFormat(locale === "ar" ? "ar-SD" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone,
    }).format(date);
    return { label, iso: date.toISOString() };
  } catch {
    return { label: date.toISOString().slice(0, 10), iso: date.toISOString() };
  }
}

function resolveImage(image: string | undefined, apiUrl: string): string {
  if (!image) return "";
  try {
    const url = new URL(image, apiUrl.endsWith("/") ? apiUrl : `${apiUrl}/`);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

function parseItems(payload: unknown, locale: Locale, apiUrl: string): LiveNewsItem[] {
  const list: RawNews[] = Array.isArray(payload)
    ? (payload as RawNews[])
    : payload && typeof payload === "object" && Array.isArray((payload as { data?: unknown }).data)
      ? ((payload as { data: RawNews[] }).data)
      : [];

  return list
    .map((raw): LiveNewsItem | null => {
      const title = (raw.title ?? "").trim();
      const content = (raw.content ?? "").replace(/\r\n/g, "\n").trim();
      if (!title || !content) return null;
      const paragraphs = content
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 10);
      const flat = content.replace(/\s+/g, " ");
      const excerpt = flat.length > 190 ? `${flat.slice(0, 187).trimEnd()}…` : flat;
      const date = formatDate(raw.published_at ?? raw.created_at, locale, "Africa/Khartoum");
      const type = TYPE_LABELS[raw.type ?? "general"] ?? TYPE_LABELS.general;
      return {
        id: String(raw._id ?? raw.id ?? `${title}-${date.iso}`),
        tag: type[locale],
        title,
        excerpt,
        paragraphs,
        image: resolveImage(raw.image, apiUrl),
        date: date.label,
        dateIso: date.iso,
      };
    })
    .filter((item): item is LiveNewsItem => item !== null)
    .slice(0, 6);
}

/**
 * Fetch published news from the TAWATI backend when `TAWATI_API_URL` is set.
 * Any network / parsing failure resolves to an empty list so the landing page
 * always falls back to the curated editorial stories.
 */
export async function getLiveNews(locale: Locale, apiUrl: string): Promise<LiveNewsItem[]> {
  if (!apiUrl) return [];
  try {
    const url = new URL("/api/v1/news", apiUrl);
    url.searchParams.set("limit", "6");
    url.searchParams.set("page", "1");
    const res = await fetch(url, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3500),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return [];
    const payload: unknown = await res.json();
    return parseItems(payload, locale, apiUrl);
  } catch {
    return [];
  }
}
