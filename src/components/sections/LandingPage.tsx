import { getDictionary } from "@/content/dictionary";
import { getSiteConfig } from "@/content/site";
import type { Locale } from "@/content/types";
import { getLiveNews } from "@/lib/news";
import { buildJsonLd } from "@/lib/seo";
import { Hero } from "@/components/hero/Hero";
import { AboutTawati } from "./AboutTawati";
import { CommunityPlatform } from "./CommunityPlatform";
import { DigitalIdentity } from "./DigitalIdentity";
import { Discover } from "./Discover";
import { Donations } from "./Donations";
import { FinalCta } from "./FinalCta";
import { Heritage } from "./Heritage";
import { MobileApp } from "./MobileApp";
import { Stories } from "./Stories";

/**
 * Complete landing page for one locale. Shared by `/` (Arabic, RTL) and
 * `/en` (English, LTR). Live news is fetched server-side when
 * `TAWATI_API_URL` is configured; otherwise curated editorial stories show.
 */
export async function LandingPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const config = getSiteConfig();
  const liveNews = await getLiveNews(locale, config.apiUrl);
  const jsonLd = JSON.stringify(buildJsonLd(locale)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Hero locale={locale} dict={dict} />
      <Discover locale={locale} dict={dict.discover} />
      <DigitalIdentity locale={locale} dict={dict.identity} />
      <CommunityPlatform locale={locale} dict={dict.community} />
      <Donations locale={locale} dict={dict.donations} config={{ donateUrl: config.donateUrl }} />
      <Stories locale={locale} dict={dict.stories} live={liveNews} />
      <Heritage locale={locale} dict={dict.heritage} />
      <MobileApp
        locale={locale}
        dict={dict.app}
        config={{ androidUrl: config.androidUrl, iosUrl: config.iosUrl }}
      />
      <AboutTawati locale={locale} dict={dict.about} />
      <FinalCta locale={locale} dict={dict.join} platformUrl={config.platformUrl} />
    </>
  );
}
