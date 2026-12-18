import Image from "next/image";
import type { ReactNode } from "react";
import { images } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRightIcon, IdCardIcon, MegaphoneIcon, NewspaperIcon, SparkIcon } from "@/components/ui/Icon";

interface CommunityPlatformProps {
  locale: Locale;
  dict: Dictionary["community"];
}

const featureIcons: Record<string, ReactNode> = {
  membership: <IdCardIcon />,
  participation: <MegaphoneIcon />,
  news: <NewspaperIcon />,
  initiatives: <SparkIcon />,
};

export function CommunityPlatform({ dict }: CommunityPlatformProps) {
  return (
    <section id="community" className="section community" aria-labelledby="community-title">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal as="p" className="kicker">
              {dict.kicker}
            </Reveal>
            <Reveal as="h2" id="community-title" delay={0.06} className="section-title mt-4 max-w-[20ch]">
              {dict.title}
            </Reveal>
          </div>
          <Reveal as="p" delay={0.12} className="section-lead lg:col-span-5">
            {dict.lead}
          </Reveal>
        </div>

        <div className="community-panel mt-14">
          <Reveal variant="zoom" className="community-media frame">
            <Image
              src={images.villageCenter.src}
              alt={dict.large.imageAlt}
              fill
              sizes="(max-width: 1024px) 92vw, 50vw"
              className="parallax-img object-cover"
              data-parallax="0.055"
            />
            <div className="community-media-shade" aria-hidden="true" />
          </Reveal>

          <Reveal delay={0.1} className="community-panel-copy card-soft">
            <h3 className="community-panel-title">{dict.large.title}</h3>
            <p className="community-panel-text">{dict.large.body}</p>

            <ol className="community-flow">
              {dict.large.flow.map((step, index) => (
                <li key={step} className="community-flow-step">
                  <span className="community-flow-num" dir="ltr">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="community-flow-label">{step}</span>
                  {index < dict.large.flow.length - 1 ? (
                    <ArrowRightIcon className="arrow-icon community-flow-arrow" aria-hidden="true" />
                  ) : null}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="community-features mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.features.map((feature, index) => (
            <Reveal key={feature.key} as="article" delay={index * 0.07} className="community-card card-soft">
              <span className="community-card-ico" aria-hidden="true">
                {featureIcons[feature.key] ?? <SparkIcon />}
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
