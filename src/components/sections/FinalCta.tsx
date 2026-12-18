import Image from "next/image";
import { images } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRightIcon, ExternalIcon } from "@/components/ui/Icon";

interface FinalCtaProps {
  locale: Locale;
  dict: Dictionary["join"];
  platformUrl: string;
}

export function FinalCta({ dict, platformUrl }: FinalCtaProps) {
  return (
    <section id="join" className="final-cta" aria-labelledby="join-title">
      <div className="final-bg" aria-hidden="true">
        <Image
          src={images.heroPoster.src}
          alt=""
          fill
          sizes="100vw"
          className="final-bg-img"
          data-parallax="0.03"
        />
      </div>
      <div className="final-overlay" aria-hidden="true" />
      <div className="container-x final-inner">
        <Reveal as="p" className="kicker kicker-light final-kicker">
          {dict.kicker}
        </Reveal>
        <Reveal as="h2" id="join-title" delay={0.06} className="final-title mt-5">
          {dict.title}
        </Reveal>
        <Reveal as="p" delay={0.12} className="final-body mt-4">
          {dict.body}
        </Reveal>
        <Reveal delay={0.18} className="final-actions mt-8">
          {platformUrl ? (
            <a
              className="btn btn-amber btn-lg"
              href={platformUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.cta}
              <ExternalIcon className="btn-ico" />
            </a>
          ) : (
            <a className="btn btn-amber btn-lg" href="#app">
              {dict.cta}
              <ArrowRightIcon className="arrow-icon btn-ico" />
            </a>
          )}
          <p className="final-note">{dict.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
