"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { BrandMark } from "./BrandMark";
import { ArrowRightIcon, CloseIcon, ExternalIcon, GlobeIcon, MenuIcon } from "@/components/ui/Icon";

type HeaderDict = Pick<Dictionary, "nav" | "a11y" | "brand">;

interface SiteHeaderProps {
  locale: Locale;
  dict: HeaderDict;
  platformUrl: string;
}

export function SiteHeader({ locale, dict, platformUrl }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname() ?? "/";

  const isEn = locale === "en";
  const homeHref = isEn ? "/en" : "/";
  const otherLocale: Locale = isEn ? "ar" : "en";

  // Mirror the current page in the other locale (home, privacy, terms).
  const rest = isEn ? pathname.replace(/^\/en(?=\/|$)/, "") || "/" : pathname;
  const otherHref = otherLocale === "en" ? (rest === "/" ? "/en" : `/en${rest}`) : rest === "/" ? "/" : rest;
  const privacyHref = isEn ? "/en/privacy" : "/privacy";
  const termsHref = isEn ? "/en/terms" : "/terms";

  // Toggle the "scrolled" glass style without triggering React re-renders.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const onScroll = () => el.toggleAttribute("data-scrolled", window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile panel: lock page scroll, close on Escape, trap focus, restore focus.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    root.classList.add("no-scroll");
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((node) => node.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      root.classList.remove("no-scroll");
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      toggle?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className="site-header" data-site-header>
      <div className="header-bar" data-header-bar>
        <div className="header-inner">
          <BrandMark href={homeHref} lang={locale} />

          <nav className="header-nav" aria-label={dict.a11y.primaryNav}>
            <ul>
              {dict.nav.items.map((item) => (
                <li key={item.href}>
                  <a href={`${homeHref}${item.href}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <Link
              href={otherHref}
              hrefLang={otherLocale}
              lang={otherLocale}
              className="lang-switch"
              aria-label={dict.a11y.languageSwitch}
            >
              <GlobeIcon className="lang-switch-ico" />
              <span>{isEn ? "العربية" : "English"}</span>
            </Link>

            {platformUrl ? (
              <a
                className="btn btn-primary btn-sm header-login"
                href={platformUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dict.nav.login}
                <ExternalIcon className="header-login-ico" />
              </a>
            ) : (
              <a className="btn btn-primary btn-sm header-login" href={`${homeHref}#join`}>
                {dict.nav.login}
                <span className="soon-tag">{dict.nav.loginSoon}</span>
              </a>
            )}

            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav-panel"
              aria-label={dict.a11y.openMenu}
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={panelRef}
        id="mobile-nav-panel"
        className="mobile-panel"
        data-open={open ? "true" : "false"}
        role="dialog"
        aria-modal="true"
        aria-label={dict.nav.menuTitle}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-panel-top">
          <BrandMark href={homeHref} lang={locale} />
          <button
            ref={closeRef}
            type="button"
            className="menu-toggle"
            aria-label={dict.a11y.closeMenu}
            onClick={close}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-panel-nav" aria-label={dict.a11y.mobileNav}>
          <ul>
            {dict.nav.items.map((item, index) => (
              <li key={item.href}>
                <a href={`${homeHref}${item.href}`} onClick={close}>
                  <span className="mobile-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mobile-link-label">{item.label}</span>
                  <ArrowRightIcon className="arrow-icon mobile-link-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-panel-foot">
          <Link
            href={otherHref}
            hrefLang={otherLocale}
            lang={otherLocale}
            className="lang-switch mobile-lang"
            onClick={close}
            aria-label={dict.a11y.languageSwitch}
          >
            <GlobeIcon className="lang-switch-ico" />
            <span>{isEn ? "العربية" : "English"}</span>
          </Link>

          {platformUrl ? (
            <a className="btn btn-primary" href={platformUrl} target="_blank" rel="noopener noreferrer" onClick={close}>
              {dict.nav.login}
              <ExternalIcon className="header-login-ico" />
            </a>
          ) : (
            <a className="btn btn-primary" href={`${homeHref}#join`} onClick={close}>
              {dict.nav.login}
              <span className="soon-tag">{dict.nav.loginSoon}</span>
            </a>
          )}
        </div>

        <div className="mobile-panel-meta">
          <Link href={privacyHref} onClick={close}>
            {isEn ? "Privacy policy" : "سياسة الخصوصية"}
          </Link>
          <span aria-hidden="true">·</span>
          <Link href={termsHref} onClick={close}>
            {isEn ? "Terms & conditions" : "الشروط والأحكام"}
          </Link>
        </div>
      </div>
    </header>
  );
}
