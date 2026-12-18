import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-700.css";
import "./globals.css";
import { BrandLockup } from "@/components/layout/BrandMark";
import { getDictionary } from "@/content/dictionary";
import { ArrowRightIcon, HomeIcon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | تواتي — Page not found | TAWATI",
  description:
    "يبدو أنك وصلت إلى رابط لا وجود له. يمكنك العودة إلى الصفحة الرئيسية واستكشاف تواتي من جديد. The page you were looking for could not be found.",
  robots: { index: false, follow: false },
};

/**
 * Global 404 (handled by Next's built-in `global-not-found` boundary because
 * the app uses two root layouts). Bilingual and dependency-free, with direct
 * routes back to the Arabic and English home pages.
 */
export default function GlobalNotFound() {
  const ar = getDictionary("ar");
  const en = getDictionary("en");

  return (
    <html lang="ar" dir="rtl">
      <body>
        <main id="main" className="notfound">
          <div className="notfound-glow" aria-hidden="true" />
          <div className="notfound-grid" aria-hidden="true" />
          <div className="notfound-inner">
            <BrandLockup href="/" ariaLabel="تواتي — الصفحة الرئيسية" />
            <p className="notfound-code" dir="ltr" aria-hidden="true">
              404
            </p>

            <div className="notfound-panel">
              <section className="notfound-block" lang="ar" dir="rtl" aria-labelledby="nf-ar-title">
                <span className="kicker">{ar.notFound.title}</span>
                <h1 id="nf-ar-title">{ar.notFound.title}</h1>
                <p>{ar.notFound.body}</p>
                <Link href="/" className="btn btn-primary">
                  <HomeIcon className="btn-ico" />
                  {ar.notFound.cta}
                  <ArrowRightIcon className="arrow-icon btn-ico" />
                </Link>
              </section>

              <section className="notfound-block notfound-block-en" lang="en" dir="ltr" aria-labelledby="nf-en-title">
                <span className="kicker">{en.notFound.title}</span>
                <h2 id="nf-en-title">{en.notFound.title}</h2>
                <p>{en.notFound.body}</p>
                <Link href="/en" className="btn btn-outline">
                  <HomeIcon className="btn-ico" />
                  {en.notFound.cta}
                  <ArrowRightIcon className="arrow-icon btn-ico" />
                </Link>
              </section>
            </div>

            <p className="notfound-foot">
              <span lang="ar">تواتي — الهوية الرقمية لجزيرة توتي</span>
              <span aria-hidden="true">·</span>
              <span lang="en">TAWATI — The digital identity of Tuti Island</span>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
