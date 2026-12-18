import Image from "next/image";
import type { ReactNode } from "react";
import { images } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import {
  ArrowRightIcon,
  AwardIcon,
  BoxIcon,
  EyeIcon,
  ExternalIcon,
  SparkIcon,
} from "@/components/ui/Icon";

interface DonationsProps {
  locale: Locale;
  dict: Dictionary["donations"];
  config: { donateUrl: string };
}

const pillarIcons: ReactNode[] = [<BoxIcon key="box" />, <SparkIcon key="spark" />, <EyeIcon key="eye" />, <AwardIcon key="award" />];

export function Donations({ dict, config }: DonationsProps) {
  return (
    <section id="initiatives" className="section donations" aria-labelledby="donations-title">
      <div className="donations-pattern" aria-hidden="true" />
      <div className="container-x relative">
        <div className="donations-head">
          <div>
            <Reveal as="p" className="kicker kicker-light">
              {dict.kicker}
            </Reveal>
            <Reveal as="h2" id="donations-title" delay={0.06} className="section-title section-title-light mt-4">
              {dict.title}
            </Reveal>
          </div>
          <Reveal as="p" delay={0.1} className="section-lead section-lead-light">
            {dict.lead}
          </Reveal>
        </div>

        <Reveal variant="fade" className="donations-banner mt-12">
          <figure className="donations-banner-frame frame">
            <Image
              src={images.communityRiverside.src}
              alt={dict.card.imageAlt}
              fill
              sizes="(max-width: 1024px) 94vw, 88vw"
              className="parallax-img object-cover"
              data-parallax="0.035"
            />
          </figure>
        </Reveal>

        <div className="donations-grid mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="donations-pillars lg:col-span-7">
            {dict.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} as="article" delay={index * 0.06} className="donation-pillar">
                <span className="donation-pillar-ico" aria-hidden="true">
                  {pillarIcons[index] ?? pillarIcons[0]}
                </span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <article className="donation-card">
              <div className="donation-card-top">
                <div className="donation-card-tags">
                  <span className="chip chip-amber">{dict.card.chip}</span>
                  <span className="donation-card-demo">{dict.card.demo}</span>
                </div>
                <h3>{dict.card.title}</h3>
                <p>{dict.card.subtitle}</p>
              </div>

              <dl className="donation-stats">
                <div>
                  <dt>{dict.card.targetLabel}</dt>
                  <dd>{dict.card.emptyValue}</dd>
                </div>
                <div>
                  <dt>{dict.card.raisedLabel}</dt>
                  <dd>{dict.card.emptyValue}</dd>
                </div>
                <div>
                  <dt>{dict.card.remainingLabel}</dt>
                  <dd>{dict.card.emptyValue}</dd>
                </div>
              </dl>

              <div className="donation-progress" aria-hidden="true">
                <span />
              </div>

              <p className="donation-note">{dict.card.note}</p>

              {config.donateUrl ? (
                <a
                  className="btn btn-amber mt-6 w-full"
                  href={config.donateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.card.cta}
                  <ExternalIcon className="btn-ico" />
                </a>
              ) : (
                <a className="btn btn-amber mt-6 w-full" href="#app">
                  {dict.card.ctaSoon}
                  <ArrowRightIcon className="arrow-icon btn-ico" />
                </a>
              )}
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
