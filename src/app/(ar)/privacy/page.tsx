import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { getDictionary } from "@/content/dictionary";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("ar", "/privacy");

export default function ArabicPrivacyPage() {
  const dict = getDictionary("ar");
  return <LegalPage locale="ar" dict={dict.legal} kind="privacy" />;
}
