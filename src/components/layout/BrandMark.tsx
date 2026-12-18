import Image from "next/image";
import Link from "next/link";

interface BrandLockupProps {
  href: string;
  /** Label for assistive tech describing where the logo leads. */
  ariaLabel: string;
  variant?: "dark" | "light";
  className?: string;
}

/** TAWATI official lockup (emblem + wordmark) used in the footer and legal chrome. */
export function BrandLockup({ href, ariaLabel, variant = "dark", className = "" }: BrandLockupProps) {
  const src = variant === "light" ? "/brand/tawati-logo-light.svg" : "/brand/tawati-logo-dark.svg";
  return (
    <Link href={href} aria-label={ariaLabel} className={`brand-lockup ${className}`}>
      <Image
        src={src}
        alt=""
        width={625}
        height={215}
        sizes="(max-width: 640px) 170px, 220px"
        className="brand-lockup-img"
        priority={false}
      />
    </Link>
  );
}

/** Header mark: the official TAWATI logo lockup (emblem + bilingual wordmark). */
export function BrandMark({ href, lang }: { href: string; lang: "ar" | "en" }) {
  return (
    <Link href={href} className="brand-mark" aria-label={lang === "ar" ? "تواتي — الصفحة الرئيسية" : "TAWATI — home"}>
      <Image
        src="/brand/tawati-logo-dark.svg"
        alt=""
        width={625}
        height={215}
        sizes="(max-width: 440px) 112px, 150px"
        className="brand-mark-logo"
        priority
      />
    </Link>
  );
}
