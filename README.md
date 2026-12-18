# TAWATI | تواتي — Landing Page

Cinematic, bilingual landing page for **TAWATI**, the digital identity of Tuti Island, Sudan.
Arabic (RTL, `/`) is the default locale; English (LTR, `/en`) mirrors it.

## Stack

- **Next.js 16** (App Router, static prerender) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (tokens in `src/app/globals.css`, section styles in `src/app/styles/*.css`)
- **GSAP + ScrollTrigger** for scroll reveals, parallax and heritage chapter transitions
- Self-hosted fonts via `@fontsource` (IBM Plex Sans Arabic + IBM Plex Sans)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000  (Arabic)  ·  /en (English)
```

Production build:

```bash
npm run build
npm run start
```

Checks:

```bash
npx tsc --noEmit
npm run lint
```

## Structure

```
src/
  app/
    (ar)/            Arabic root layout  →  /
      page.tsx, privacy/, terms/
    (en)/en/         English root layout →  /en, /en/privacy, /en/terms
    globals.css      design tokens, base/component classes, hero styles
    styles/          per-section CSS (chrome, discover, identity, community,
                     donations, stories, heritage, app, about, final-cta, pages)
    manifest.ts, robots.ts, sitemap.ts, not-found.tsx
  components/
    hero/            Hero.tsx (WAAPI intro, centred Arabic lockup), LineField.tsx
    layout/          RootShell, SiteHeader, SiteFooter, LegalPage, RevealObserver
    motion/          Reveal wrapper, reveal/parallax engine
    sections/        Discover, DigitalIdentity, CommunityPlatform, Donations,
                     Stories, Heritage, MobileApp, About, FinalCta, LandingPage
    ui/              Icon set, Wordmark
  content/
    dictionaries/    ar.ts, en.ts (all copy), types.ts, dictionary.ts
    media.ts         authentic Tuti photography manifest + brand assets
    site.ts          env-driven site configuration
  lib/
    seo.ts           metadata / OG / Twitter / hreflang / JSON-LD builders
    news.ts          optional live news from the TAWATI backend
    usePrefersReducedMotion.ts
public/
  images/            authentic Tuti Island imagery + NASA ISS locator frame
  og/                Open Graph cover (1200×630)
  brand/             logo, app icon set, favicon
```

## Environment variables

Copy `.env.example` to `.env.local`. **Every value is optional** — when a URL is
missing the UI degrades gracefully (no dead buttons, no invented figures):
store badges, login, donations and the final CTA fall back to on-page anchors
with a “Soon / قريباً” label, social icons are only rendered when configured,
and Stories shows curated editorial content.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical, hreflang, OG image URLs, `sitemap.xml`, `robots.txt` |
| `NEXT_PUBLIC_PLATFORM_URL` | “Platform login” / “Join TAWATI” destination (empty → `#join` / `#app`) |
| `NEXT_PUBLIC_DONATE_URL` | Donation CTA deep link (empty → app section) |
| `NEXT_PUBLIC_ANDROID_STORE_URL` | Google Play listing — only after publication |
| `NEXT_PUBLIC_IOS_STORE_URL` | App Store listing — only after publication |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Footer contact e-mail (optional) |
| `NEXT_PUBLIC_SOCIAL_FACEBOOK`, `_INSTAGRAM`, `_X`, `_YOUTUBE` | Footer social links (rendered only when set) |
| `TAWATI_API_URL` | Server-side TAWATI backend base URL; when set, “Island News” reads `GET /api/v1/news`, otherwise stays static/editorial |

Rebuild after changing any `NEXT_PUBLIC_*` variable.

## Behaviour notes

- **Hero intro** mirrors the `wild-pill-hero` reference: the pill opens from a
  hairline to a stadium (horizontally on desktop, vertically full-width on
  phones), the word slides apart, backdrop lines fade in, nav slides down and
  the footer bar rises (WAAPI, 2100 ms). A replay control sits inside the pill.
  Skipped entirely with `prefers-reduced-motion`.
- **Hero lockup**: the pill holds a static photograph of Tuti Bridge at sunset
  (landscape on desktop, portrait on phones — no WebGL/3D scene). In Arabic the
  layout reads `تو` + pill + `اتي` (the pill sits between the waw and the alif,
  with seven kashidas between taa and waw for a clearly visible space and two
  between taa and yaa, so both pairs breathe and the extra width grows outward
  away from the pill). The
  lockup is a three-column grid with equal side tracks, so the pill stays on
  the exact horizontal centre of the screen before and after the intro opens.
  English keeps `TAW` + pill + `ATI`.
- **Stories** opens a native modal `<dialog>` (Esc, backdrop click, scroll lock,
  focus return).
- **Heritage** uses a sticky image viewer driven by scroll chapters; with
  reduced motion the chapter buttons act as a manual viewer.
- **Accessibility**: skip link, landmark roles, visible focus rings, keyboard
  operable menu/dialog/viewer, `aria-expanded`/`aria-pressed` states, alt text
  on every photograph, reduced-motion support.
- **SEO**: localized titles/descriptions, canonical + hreflang (`ar`, `en`,
  `x-default`), Open Graph + Twitter cards, JSON-LD (`Organization`,
  `WebSite`, `WebPage`), `sitemap.xml`, `robots.txt`, `manifest.webmanifest`.

## Deploy

Any Node host supporting Next.js 16 (Vercel, Docker, etc.):

1. Set the environment variables for the production origin.
2. `npm run build && npm run start` (all routes are statically prerendered).
