import Image from "next/image";
import { brand, images, officialAssetsCredit } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { CheckIcon } from "@/components/ui/Icon";

interface AboutTawatiProps {
  locale: Locale;
  dict: Dictionary["about"];
}

const ABOUT_ALT: Record<Locale, string> = {
  ar: "تصميم تعريفي رسمي من تواتي: منصة واحدة تجمع مجتمع جزيرة توتي",
  en: "Official TAWATI visual: one platform bringing the Tuti Island community together",
};

export function AboutTawati({ locale, dict }: AboutTawatiProps) {
  const isEn = locale === "en";

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container-x">
        <div className="about-grid">
          <div className="about-copy">
            <Reveal as="p" className="kicker">
              {dict.kicker}
            </Reveal>
            <Reveal as="h2" id="about-title" delay={0.06} className="section-title mt-4">
              {dict.title}
            </Reveal>
            <Reveal as="p" delay={0.1} className="section-lead mt-5">
              {dict.body}
            </Reveal>

            <ul className="about-values mt-8">
              {dict.values.map((value, index) => (
                <Reveal as="li" key={value} delay={index * 0.06 + 0.05} className="about-value">
                  <span className="about-value-ico" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{value}</span>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal variant="zoom" delay={0.08} className="about-visual">
            <figure className="about-frame frame">
              <Image
                src={images.official4.src}
                alt={ABOUT_ALT[locale]}
                width={images.official4.width}
                height={images.official4.height}
                sizes="(max-width: 1024px) 92vw, 54vw"
                className="about-img parallax-img"
                data-parallax="0.035"
              />
              <figcaption className="about-stamp">
                <Image src={brand.appIconSmall} alt="" width={192} height={192} className="about-stamp-ico" />
                <span>
                  <b>{isEn ? "TAWATI" : "تواتي"}</b>
                  <i>{isEn ? "One platform for Tuti" : "منصة واحدة لمجتمع توتي"}</i>
                </span>
              </figcaption>
            </figure>
            <p className="about-caption credit">{officialAssetsCredit[locale]}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
