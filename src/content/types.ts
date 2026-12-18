export type Locale = "ar" | "en";

export interface NavItem {
  label: string;
  href: string;
}

export interface StoryCopy {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  body: string[];
  image: "confluence" | "alley" | "fields" | "bridge";
  readTime: string;
}

export interface CreditItem {
  id: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export interface Dictionary {
  locale: Locale;
  dir: "rtl" | "ltr";
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogLocale: string;
    siteName: string;
    ogImageAlt: string;
  };
  a11y: {
    skipToContent: string;
    toTop: string;
    openMenu: string;
    closeMenu: string;
    primaryNav: string;
    mobileNav: string;
    languageSwitch: string;
    switchToEnglish: string;
    switchToArabic: string;
    replayIntro: string;
    externalLink: string;
  };
  brand: {
    latin: string;
    tagline: string;
  };
  nav: {
    items: NavItem[];
    login: string;
    loginSoon: string;
    menuTitle: string;
  };
  hero: {
    word: string;
    /** The word split around the hero pill (reading order), e.g. "TAW" + "ATI". */
    wordParts: [string, string];
    headline: string;
    headlineLines: [string, string];
    supporting: string;
    ctaPrimary: string;
    ctaSecondary: string;
    posterAlt: string;
    sceneNote: string;
    photoCredit: string;
  };
  discover: {
    kicker: string;
    title: string;
    lead: string;
    mainAlt: string;
    mainCaption: string;
    mapTitle: string;
    mapBody: string;
    mapAlt: string;
    mapCaption: string;
    mapMarker: string;
    facts: { value: string; label: string }[];
    chapters: { no: string; title: string; body: string; imageAlt: string }[];
    archive: {
      kicker: string;
      title: string;
      body: string;
      caption: string;
      alt: string;
    };
  };
  identity: {
    kicker: string;
    title: string;
    lead: string;
    card: {
      badge: string;
      demo: string;
      nameLabel: string;
      nameValue: string;
      familyLabel: string;
      familyValue: string;
      idLabel: string;
      idValue: string;
      verified: string;
      label: string;
    };
    features: { title: string; body: string }[];
  };
  community: {
    kicker: string;
    title: string;
    lead: string;
    large: {
      title: string;
      body: string;
      flow: string[];
      imageAlt: string;
    };
    features: { key: string; title: string; body: string }[];
    initiativesAlt: string;
  };
  donations: {
    kicker: string;
    title: string;
    lead: string;
    pillars: { title: string; body: string }[];
    card: {
      chip: string;
      demo: string;
      title: string;
      subtitle: string;
      targetLabel: string;
      raisedLabel: string;
      remainingLabel: string;
      emptyValue: string;
      note: string;
      imageAlt: string;
      cta: string;
      ctaSoon: string;
    };
  };
  stories: {
    kicker: string;
    title: string;
    lead: string;
    editorialNote: string;
    readStory: string;
    close: string;
    featured: string;
    items: StoryCopy[];
    liveBadge: string;
  };
  heritage: {
    kicker: string;
    title: string;
    lead: string;
    slides: { no: string; title: string; body: string; imageAlt: string }[];
    hint: string;
  };
  app: {
    kicker: string;
    title: string;
    lead: string;
    features: string[];
    soonChip: string;
    googlePlay: { small: string; store: string; soonLabel: string; soonHint: string };
    appStore: { small: string; store: string; soonLabel: string; soonHint: string };
    demoNote: string;
    phones: {
      home: {
        greeting: string;
        subtitle: string;
        chip: string;
        newsTitle: string;
        news1: string;
        news2: string;
        newsTag1: string;
        newsTag2: string;
        initiativesTitle: string;
        initiative1: string;
        initiative2: string;
      };
      donate: {
        title: string;
        subtitle: string;
        demo: string;
        cardTitle: string;
        cardSubtitle: string;
        progressLabel: string;
        demoTag: string;
        quickLabel: string;
        categories: string[];
        action: string;
        navLabel: string;
      };
      identity: {
        title: string;
        cardBadge: string;
        greeting: string;
        nameLabel: string;
        nameValue: string;
        familyLabel: string;
        familyValue: string;
        idLabel: string;
        idValue: string;
        status: string;
        hint: string;
        navLabel: string;
      };
    };
  };
  about: {
    kicker: string;
    title: string;
    body: string;
    values: string[];
  };
  join: {
    kicker: string;
    title: string;
    body: string;
    cta: string;
    note: string;
  };
  footer: {
    about: string;
    quickTitle: string;
    platformTitle: string;
    platformLinks: NavItem[];
    contactTitle: string;
    contactSoon: string;
    sourceLabel: string;
    socialTitle: string;
    socialSoon: string;
    privacy: string;
    terms: string;
    credits: string;
    creditsTitle: string;
    creditsIntro: string;
    creditsNote: string;
    rights: string;
    backToTop: string;
  };
  legal: {
    updated: string;
    privacy: {
      title: string;
      description: string;
      intro: string;
      sections: { heading: string; body: string[] }[];
    };
    terms: {
      title: string;
      description: string;
      intro: string;
      sections: { heading: string; body: string[] }[];
    };
    back: string;
  };
  notFound: {
    title: string;
    body: string;
    cta: string;
  };
}
