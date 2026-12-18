import type { ReactNode } from "react";
import { getDictionary } from "@/content/dictionary";
import { getSiteConfig } from "@/content/site";
import type { Locale } from "@/content/types";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/**
 * Adds the `motion` capability class before first paint, and only when the
 * visitor has not asked for reduced motion. Scroll reveals and other
 * progressive effects are scoped to it.
 */
const MOTION_SCRIPT = `(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion');}}catch(e){}})();`;

const NOSCRIPT_CSS = "[data-reveal]{opacity:1!important;transform:none!important}";

interface RootShellProps {
  locale: Locale;
  children: ReactNode;
}

/** Shared document chrome (html/body, skip link, header, footer, observers) for both locales. */
export function RootShell({ locale, children }: RootShellProps) {
  const dict = getDictionary(locale);
  const config = getSiteConfig();

  return (
    <html lang={locale} dir={dict.dir} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- inline boot script must run before first paint */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NOSCRIPT_CSS }} />
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">
          {dict.a11y.skipToContent}
        </a>
        <SiteHeader locale={locale} dict={dict} platformUrl={config.platformUrl} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} config={config} />
        <RevealObserver />
      </body>
    </html>
  );
}
