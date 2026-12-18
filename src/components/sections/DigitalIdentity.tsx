import Image from "next/image";
import { brand } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { IdCardIcon, ShieldIcon, TreeIcon } from "@/components/ui/Icon";

interface DigitalIdentityProps {
  locale: Locale;
  dict: Dictionary["identity"];
}

export function DigitalIdentity({ dict }: DigitalIdentityProps) {
  const featureIcons = [<IdCardIcon key="id" />, <TreeIcon key="tree" />, <ShieldIcon key="shield" />];

  return (
    <section id="identity" className="section identity" aria-labelledby="identity-title">
      <div className="identity-halo" aria-hidden="true" />
      <div className="container-x">
        <div className="identity-grid">
          <div className="identity-copy">
            <Reveal as="p" className="kicker">
              {dict.kicker}
            </Reveal>
            <Reveal as="h2" id="identity-title" delay={0.06} className="section-title mt-4">
              {dict.title}
            </Reveal>
            <Reveal as="p" delay={0.1} className="section-lead mt-5">
              {dict.lead}
            </Reveal>

            <ul className="identity-features mt-9">
              {dict.features.map((feature, index) => (
                <Reveal as="li" key={feature.title} delay={0.08 * index + 0.05} className="identity-feature">
                  <span className="identity-feature-ico" aria-hidden="true">
                    {featureIcons[index] ?? featureIcons[0]}
                  </span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal variant="zoom" delay={0.1} className="identity-visual">
            <div className="id-stage" role="img" aria-label={dict.card.label}>
              <div className="id-arc id-arc-1" aria-hidden="true" />
              <div className="id-arc id-arc-2" aria-hidden="true" />
              <div className="id-watermark" aria-hidden="true">
                <Image src={brand.emblem} alt="" width={222} height={214} />
              </div>

              <div className="id-card-back" aria-hidden="true" />

              <div className="id-card">
                <div className="id-card-pattern" aria-hidden="true" />
                <div className="id-card-top">
                  <Image
                    src="/brand/tawati-emblem-light.svg"
                    alt=""
                    width={222}
                    height={214}
                    className="id-card-emblem"
                  />
                  <div className="id-card-badges">
                    <span className="id-card-badge">{dict.card.badge}</span>
                    <span className="id-card-demo">{dict.card.demo}</span>
                  </div>
                </div>

                <div className="id-card-rows">
                  <div className="id-card-row">
                    <span className="id-label">{dict.card.nameLabel}</span>
                    <span className="id-value id-value-lg">{dict.card.nameValue}</span>
                  </div>
                  <div className="id-card-row">
                    <span className="id-label">{dict.card.familyLabel}</span>
                    <span className="id-value">{dict.card.familyValue}</span>
                  </div>
                </div>

                <div className="id-card-bottom">
                  <div className="id-chip" aria-hidden="true">
                    <span />
                  </div>
                  <div className="id-card-id">
                    <span className="id-label">{dict.card.idLabel}</span>
                    <span className="id-value id-number" dir="ltr">
                      {dict.card.idValue}
                    </span>
                  </div>
                  <span className="id-verified">
                    <ShieldIcon />
                    {dict.card.verified}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
