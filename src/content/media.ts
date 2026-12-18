import type { CreditItem } from "./types";

/**
 * Central media manifest. Every image path, intrinsic size and licence lives here
 * so sections stay free of hard-coded asset strings.
 */
export const images = {
  heroPoster: { src: "/images/hero-bridge-sunset.webp", width: 1920, height: 960 },
  heroPosterPortrait: {
    src: "/images/hero-bridge-sunset-portrait.webp",
    width: 866,
    height: 1083,
  },
  farmsAerial: { src: "/images/island-farms-aerial.webp", width: 1600, height: 1200 },
  satellite: { src: "/images/nile-confluence-satellite.webp", width: 1600, height: 1060 },
  confluenceShore: { src: "/images/nile-confluence-shore.webp", width: 1400, height: 1050 },
  villageCenter: { src: "/images/tuti-village-center.webp", width: 1600, height: 1072 },
  blueNileBoat: { src: "/images/blue-nile-boat.webp", width: 1600, height: 900 },
  bridgeFarms: { src: "/images/tuti-bridge-farms.webp", width: 1600, height: 1200 },
  greenFields: { src: "/images/tuti-green-fields.webp", width: 1600, height: 1200 },
  wheatTower: { src: "/images/wheat-tuti-tower.webp", width: 1600, height: 1067 },
  tinneDrawing: { src: "/images/tuti-tinne-drawing.webp", width: 1024, height: 700 },
  shoreBoats: { src: "/images/tuti-shore-boats.webp", width: 1600, height: 1067 },
  shopkeeper: { src: "/images/tuti-shopkeeper.webp", width: 940, height: 1672 },
  alley: { src: "/images/tuti-alley.webp", width: 1086, height: 1448 },
  family: { src: "/images/tawati-family.webp", width: 1024, height: 1024 },
  communityRiverside: {
    src: "/images/community-support-riverside.webp",
    width: 2048,
    height: 768,
  },
  official1: { src: "/images/tawati-official-1.webp", width: 1920, height: 1200 },
  official2: { src: "/images/tawati-official-2.webp", width: 1920, height: 1200 },
  official3: { src: "/images/tawati-official-3.webp", width: 1920, height: 1200 },
  official4: { src: "/images/tawati-official-4.webp", width: 1920, height: 1200 },
  appHome: { src: "/images/app/app-home.webp", width: 820, height: 1831 },
  appSplash: { src: "/images/app/app-splash.webp", width: 820, height: 1795 },
  appCampaign: { src: "/images/app/app-campaign.webp", width: 820, height: 1831 },
} as const;

export type ImageKey = keyof typeof images;

export const brand = {
  logo: "/brand/tawati-logo.svg",
  emblem: "/brand/tawati-emblem.svg",
  appIcon: "/brand/tawati-app-icon-512.png",
  appIconSmall: "/brand/tawati-app-icon-192.png",
  ogImage: "/og/og-cover.jpg",
} as const;

/**
 * Image credits. Photographs from Wikimedia Commons are used under their
 * respective open licences (see `licenseUrl`); official TAWATI visuals belong
 * to the TAWATI project.
 */
export const credits: (CreditItem & { label: { ar: string; en: string } })[] = [
  {
    id: "bridgeSunset",
    author: "Mogtaba kanary",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File%3A%D8%A7%D9%84%D8%B5%D9%8A%D8%A7%D8%AF%D9%8A%D9%86_%D8%AA%D8%AD%D8%AA_%D9%83%D8%A8%D8%B1%D9%8A_%D8%AA%D9%88%D8%AA%D9%8A.jpg",
    label: { ar: "جسر توتي عند الغروب", en: "Tuti Bridge at sunset" },
  },
  {
    id: "farmsAerial",
    author: "Mojtaba Abdlbagi",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File%3A%D9%85%D8%B2%D8%A7%D8%B1%D8%B9_%D8%A8%D8%AC%D8%B2%D9%8A%D8%B1%D8%A9_%D8%AA%D9%88%D8%AA%D9%8A_%D8%B9%D9%84%D9%89_%D8%B6%D9%81%D8%A7%D9%81_%D8%A7%D9%84%D9%86%D9%8A%D9%84_%D8%A7%D9%84%D8%A3%D8%B2%D8%B1%D9%82_%D9%88_%D9%83%D8%A8%D8%B1%D9%8A_%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AF.jpg",
    label: { ar: "مزارع توتي على ضفاف النيل الأزرق", en: "Tuti farms along the Blue Nile" },
  },
  {
    id: "satellite",
    author: "NASA",
    license: "Public domain",
    licenseUrl: "",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Khartoum_ISS010E23451_lrg.jpg",
    label: { ar: "صورة فضائية لمدينة الخرطوم", en: "Satellite image of Khartoum" },
  },
  {
    id: "confluence",
    author: "Petr Adam Dohnálek",
    license: "CC BY-SA 3.0 CZ",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/cz/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Confluence_of_Nile_(Khartoum)_001.jpg",
    label: { ar: "ملتقى النيلين من جزيرة توتي", en: "Confluence of the Niles from Tuti Island" },
  },
  {
    id: "village",
    author: "Bertramz",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Tuti_island_village.jpg",
    label: { ar: "وسط قرية جزيرة توتي", en: "Village centre of Tuti Island" },
  },
  {
    id: "boat",
    author: "Esam Idris",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:A_boat_on_the_Blue_Nile.jpg",
    label: { ar: "قارب على النيل الأزرق أمام جزيرة توتي", en: "A boat on the Blue Nile by Tuti Island" },
  },
  {
    id: "bridgeFarms",
    author: "Mojtaba Abdlbagi",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File%3A%D8%A7%D9%84%D9%86%D9%8A%D9%84_%D8%A7%D9%84%D8%A3%D8%B2%D8%B1%D9%82_%D9%88_%D8%A8%D8%B1%D8%AC_%D8%A7%D9%84%D9%81%D8%A7%D8%AA%D8%AD_%D9%88_%D9%83%D8%A8%D8%B1%D9%8A_%D8%AA%D9%88%D8%AA%D9%8A.jpg",
    label: { ar: "النيل الأزرق وبرج الفاتح وجسر توتي", en: "The Blue Nile, Al-Fateh Tower and Tuti Bridge" },
  },
  {
    id: "fields",
    author: "Mojtaba Abdlbagi",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File%3A%D9%85%D8%AD%D8%B5%D9%88%D9%84_%D8%B9%D9%8A%D8%B4_%D8%A7%D9%84%D8%B1%D9%8A%D9%81_%D8%A8%D8%AC%D8%B2%D9%8A%D8%B1%D8%A9_%D8%AA%D9%88%D8%AA%D9%8A.jpg",
    label: { ar: "حقول خضراء في جزيرة توتي", en: "Green fields on Tuti Island" },
  },
  {
    id: "tinne",
    author: "Alexine Tinne",
    license: "Public domain",
    licenseUrl: "",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:TutiIslandTinne.jpg",
    label: { ar: "رسم للجزيرة من القرن التاسع عشر", en: "19th-century drawing of the island" },
  },
];

export const officialAssetsCredit = {
  ar: "المواد البصرية الرسمية لتطبيق تواتي © تواتي",
  en: "Official TAWATI app visuals © TAWATI",
};
