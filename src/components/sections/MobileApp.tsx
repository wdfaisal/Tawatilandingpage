import Image from "next/image";
import type { ReactNode } from "react";
import { images } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { AppleIcon, CheckIcon, GooglePlayIcon } from "@/components/ui/Icon";

interface MobileAppProps {
  locale: Locale;
  dict: Dictionary["app"];
  config: { androidUrl: string; iosUrl: string };
}

interface StoreBadgeProps {
  href: string;
  icon: ReactNode;
  small: string;
  store: string;
  soonLabel: string;
  soonHint: string;
}

function StoreBadge({ href, icon, small, store, soonLabel, soonHint }: StoreBadgeProps) {
  const main = (
    <>
      <span className="store-ico" aria-hidden="true">
        {icon}
      </span>
      <span className="store-text">
        <span className="store-small">{small}</span>
        <span className="store-name">{store}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className="store-btn"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${small} ${store}`}
      >
        {main}
      </a>
    );
  }

  return (
    <span className="store-btn is-soon" title={soonHint}>
      {main}
      <span className="store-soon">
        {soonLabel}
        <span className="sr-only"> — {soonHint}</span>
      </span>
    </span>
  );
}

export function MobileApp({ dict, config }: MobileAppProps) {
  const hasStore = Boolean(config.androidUrl || config.iosUrl);

  return (
    <section id="app" className="section app-section" aria-labelledby="app-title">
      <div className="app-glow app-glow-1" aria-hidden="true" />
      <div className="app-glow app-glow-2" aria-hidden="true" />
      <div className="container-x relative">
        <div className="app-grid">
          <div className="app-copy">
            <div className="app-kicker-row">
              <Reveal as="p" className="kicker kicker-light">
                {dict.kicker}
              </Reveal>
              {hasStore ? null : (
                <Reveal delay={0.05}>
                  <span className="chip chip-amber">{dict.soonChip}</span>
                </Reveal>
              )}
            </div>
            <Reveal as="h2" id="app-title" delay={0.06} className="section-title section-title-light mt-4">
              {dict.title}
            </Reveal>
            <Reveal as="p" delay={0.1} className="section-lead section-lead-light mt-5">
              {dict.lead}
            </Reveal>

            <ul className="app-features mt-8">
              {dict.features.map((feature, index) => (
                <Reveal as="li" key={feature} delay={0.05 * index + 0.05}>
                  <span className="app-feature-check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{feature}</span>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.1} className="app-stores mt-9">
              <StoreBadge
                href={config.androidUrl}
                icon={<GooglePlayIcon />}
                small={dict.googlePlay.small}
                store={dict.googlePlay.store}
                soonLabel={dict.googlePlay.soonLabel}
                soonHint={dict.googlePlay.soonHint}
              />
              <StoreBadge
                href={config.iosUrl}
                icon={<AppleIcon />}
                small={dict.appStore.small}
                store={dict.appStore.store}
                soonLabel={dict.appStore.soonLabel}
                soonHint={dict.appStore.soonHint}
              />
            </Reveal>
          </div>

          <Reveal variant="fade" delay={0.08} className="app-phones">
            <div className="phone-deck" role="img" aria-label={dict.demoNote}>
              {/* Campaign screen — real app screenshot */}
              <div className="phone phone-campaign">
                <div className="phone-screen phone-screen-real">
                  <Image
                    src={images.appCampaign.src}
                    alt=""
                    fill
                    sizes="(max-width: 860px) 42vw, 260px"
                    className="phone-shot"
                  />
                </div>
              </div>

              {/* Splash screen — real app screenshot (centre) */}
              <div className="phone phone-splash">
                <div className="phone-screen phone-screen-real">
                  <Image
                    src={images.appSplash.src}
                    alt=""
                    fill
                    sizes="(max-width: 860px) 48vw, 300px"
                    className="phone-shot"
                  />
                </div>
              </div>

              {/* Home screen — real app screenshot */}
              <div className="phone phone-home">
                <div className="phone-screen phone-screen-real">
                  <Image
                    src={images.appHome.src}
                    alt=""
                    fill
                    sizes="(max-width: 860px) 42vw, 260px"
                    className="phone-shot"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal as="p" variant="fade" delay={0.1} className="app-demo-note">
          {dict.demoNote}
        </Reveal>
      </div>
    </section>
  );
}
