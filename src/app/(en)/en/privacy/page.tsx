import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { getDictionary } from "@/content/dictionary";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("en", "/privacy");

export default function EnglishPrivacyPage() {
  const dict = getDictionary("en");
  return <LegalPage locale="en" dict={dict.legal} kind="privacy" />;
}
