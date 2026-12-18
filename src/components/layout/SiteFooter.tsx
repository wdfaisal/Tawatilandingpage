import Link from "next/link";
import type { ReactNode } from "react";
import { officialAssetsCredit, credits } from "@/content/media";
import { socialLabel, type SiteConfig, type SocialKey } from "@/content/site";
import type { Dictionary, Locale } from "@/content/types";
import {
  ArrowUpIcon,
  ChevronDownIcon,
  ExternalIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/ui/Icon";
import { BrandLockup } from "./BrandMark";

interface SiteFooterProps {
  locale: Locale;
  dict: Pick<Dictionary, "footer" | "a11y" | "meta" | "brand" | "nav" | "legal">;
  config: Pick<SiteConfig, "contactEmail" | "social">;
}

const socialIcons: Record<SocialKey, ReactNode> = {
  facebook: <FacebookIcon />,
  instagram: <InstagramIcon />,
  x: <XIcon />,
  youtube: <YoutubeIcon />,
};

export function SiteFooter({ locale, dict, config }: SiteFooterProps) {
  const isEn = locale === "en";
  const homeHref = isEn ? "/en" : "/";
  const privacyHref = isEn ? "/en/privacy" : "/privacy";
  const termsHref = isEn ? "/en/terms" : "/terms";
  const year = 2026;

  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container-x footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandLockup
              href={homeHref}
              variant="light"
              ariaLabel={isEn ? "TAWATI — home" : "تواتي — الصفحة الرئيسية"}
            />
            <p className="footer-about">{dict.footer.about}</p>
            <p className="footer-tagline">
              <span className="footer-tagline-dot" aria-hidden="true" />
              {dict.brand.tagline}
            </p>
          </div>

          <nav className="footer-col" aria-label={dict.footer.quickTitle}>
            <h2 className="footer-heading">{dict.footer.quickTitle}</h2>
            <ul>
              {dict.nav.items.map((item) => (
                <li key={item.href}>
                  <a href={`${homeHref}${item.href}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label={dict.footer.platformTitle}>
            <h2 className="footer-heading">{dict.footer.platformTitle}</h2>
            <ul>
              {dict.footer.platformLinks.map((item) => (
                <li key={item.href}>
                  <a href={`${homeHref}${item.href}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col footer-col-contact">
            <h2 className="footer-heading">{dict.footer.contactTitle}</h2>
            {config.contactEmail ? (
              <a className="footer-email" href={`mailto:${config.contactEmail}`}>
                <MailIcon className="footer-email-ico" />
                <span dir="ltr">{config.contactEmail}</span>
              </a>
            ) : (
              <p className="footer-soon">{dict.footer.contactSoon}</p>
            )}

            <h2 className="footer-heading footer-heading-social">{dict.footer.socialTitle}</h2>
            {config.social.length > 0 ? (
              <ul className="footer-social">
                {config.social.map((item) => (
                  <li key={item.key}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${socialLabel(item.key, locale)} — ${dict.a11y.externalLink}`}
                    >
                      {socialIcons[item.key]}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="footer-social-soon">
                <span className="footer-social-icons" aria-hidden="true">
                  {(["facebook", "instagram", "x", "youtube"] as SocialKey[]).map((key) => (
                    <span key={key}>{socialIcons[key]}</span>
                  ))}
                </span>
                <span>{dict.footer.socialSoon}</span>
              </div>
            )}
          </div>
        </div>

        <details className="footer-credits">
          <summary>
            <span>{dict.footer.credits}</span>
            <ChevronDownIcon className="footer-credits-ico" />
          </summary>
          <div className="footer-credits-body">
            <h3>{dict.footer.creditsTitle}</h3>
            <p className="footer-credits-intro">{dict.footer.creditsIntro}</p>
            <ul>
              {credits.map((credit) => (
                <li key={credit.id}>
                  <span className="credit-label">{credit.label[locale]}</span>
                  <span className="credit-sep" aria-hidden="true">
                    —
                  </span>
                  <span>{credit.author}</span>
                  <span className="credit-sep" aria-hidden="true">
                    ·
                  </span>
                  {credit.licenseUrl ? (
                    <a href={credit.licenseUrl} target="_blank" rel="license noopener noreferrer">
                      {credit.license}
                    </a>
                  ) : (
                    <span>{credit.license}</span>
                  )}
                  <span className="credit-sep" aria-hidden="true">
                    ·
                  </span>
                  <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {dict.footer.sourceLabel}
                    <ExternalIcon className="inline-ico" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="footer-credits-note">
              {officialAssetsCredit[locale]} · {dict.footer.creditsNote}
            </p>
          </div>
        </details>

        <div className="footer-bottom">
          <p>
            © {year} {dict.meta.siteName} — {dict.footer.rights}
          </p>
          <div className="footer-legal">
            <Link href={privacyHref}>{dict.footer.privacy}</Link>
            <span aria-hidden="true">·</span>
            <Link href={termsHref}>{dict.footer.terms}</Link>
          </div>
          <a className="footer-top" href={`${homeHref}#home`}>
            <ArrowUpIcon />
            <span>{dict.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
