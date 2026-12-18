import Image from "next/image";
import type { ReactNode } from "react";
import { brand } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import {
  AppleIcon,
  ArrowRightIcon,
  BellIcon,
  BookIcon,
  BowlIcon,
  CheckIcon,
  DropIcon,
  GooglePlayIcon,
  HeartIcon,
  HomeIcon,
  NewspaperIcon,
  PulseIcon,
  ShieldIcon,
  SparkIcon,
  TreeIcon,
  UserIcon,
  WalletIcon,
} from "@/components/ui/Icon";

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

function PhoneStatus() {
  return (
    <div className="ph-status">
      <span dir="ltr">9:41</span>
      <span className="ph-status-pill" />
      <span className="ph-status-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

function PhoneAppBar({ name, right }: { name: string; right?: ReactNode }) {
  return (
    <div className="ph-appbar">
      <span className="ph-appbar-brand">
        <Image src={brand.appIconSmall} alt="" width={192} height={192} />
        <b>{name}</b>
      </span>
      <span className="ph-appbar-right">{right ?? <BellIcon />}</span>
    </div>
  );
}

function PhoneNav({ active, label }: { active: "home" | "donate" | "identity"; label?: string }) {
  return (
    <div className="ph-nav" aria-hidden="true">
      <span className={active === "home" ? "is-on" : undefined}>
        <HomeIcon />
        {active === "home" && label ? <i>{label}</i> : null}
      </span>
      <span>
        <NewspaperIcon />
      </span>
      <span className={active === "donate" ? "is-on" : undefined}>
        <WalletIcon />
        {active === "donate" && label ? <i>{label}</i> : null}
      </span>
      <span className={active === "identity" ? "is-on" : undefined}>
        <UserIcon />
        {active === "identity" && label ? <i>{label}</i> : null}
      </span>
    </div>
  );
}

export function MobileApp({ locale, dict, config }: MobileAppProps) {
  const isEn = locale === "en";
  const brandName = isEn ? "TAWATI" : "تواتي";
  const { home, donate, identity } = dict.phones;
  const hasStore = Boolean(config.androidUrl || config.iosUrl);
  const categoryIcons: ReactNode[] = [
    <BowlIcon key="kitchens" />,
    <DropIcon key="water" />,
    <BookIcon key="education" />,
    <PulseIcon key="health" />,
  ];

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
              {/* Home screen */}
              <div className="phone phone-home">
                <div className="phone-screen phone-screen-home">
                  <PhoneStatus />
                  <PhoneAppBar name={brandName} />
                  <div className="ph-body">
                    <p className="ph-greeting">{home.greeting}</p>
                    <p className="ph-sub">{home.subtitle}</p>
                    <span className="ph-chip">
                      <SparkIcon />
                      {home.chip}
                    </span>

                    <div className="ph-section-title">
                      <span>{home.newsTitle}</span>
                      <span className="ph-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                    </div>
                    <div className="ph-news-card">
                      <span className="ph-news-thumb">
                        <NewspaperIcon />
                      </span>
                      <div>
                        <span className="ph-tag">{home.newsTag1}</span>
                        <p>{home.news1}</p>
                      </div>
                    </div>
                    <div className="ph-news-card">
                      <span className="ph-news-thumb is-green">
                        <TreeIcon />
                      </span>
                      <div>
                        <span className="ph-tag is-green">{home.newsTag2}</span>
                        <p>{home.news2}</p>
                      </div>
                    </div>

                    <div className="ph-section-title">
                      <span>{home.initiativesTitle}</span>
                    </div>
                    <div className="ph-tiles">
                      <div className="ph-tile">
                        <span>
                          <HeartIcon />
                        </span>
                        <p>{home.initiative1}</p>
                      </div>
                      <div className="ph-tile is-amber">
                        <span>
                          <SparkIcon />
                        </span>
                        <p>{home.initiative2}</p>
                      </div>
                    </div>
                  </div>
                  <PhoneNav active="home" />
                </div>
              </div>

              {/* Donate screen */}
              <div className="phone phone-donate">
                <div className="phone-screen phone-screen-donate">
                  <PhoneStatus />
                  <PhoneAppBar name={brandName} />
                  <div className="ph-body">
                    <p className="ph-greeting">{donate.title}</p>
                    <p className="ph-sub">{donate.subtitle}</p>

                    <div className="ph-card ph-card-donate">
                      <div className="ph-card-tags">
                        <span className="ph-tag ph-tag-amber">{donate.demoTag}</span>
                        <span className="ph-tag ph-tag-ghost">{donate.demo}</span>
                      </div>
                      <p className="ph-card-title">{donate.cardTitle}</p>
                      <p className="ph-card-sub">{donate.cardSubtitle}</p>
                      <div className="ph-progress-head">
                        <span>{donate.progressLabel}</span>
                      </div>
                      <div className="ph-progress">
                        <span />
                      </div>
                      <div className="ph-btn">
                        {donate.action}
                        <ArrowRightIcon />
                      </div>
                    </div>

                    <p className="ph-label">{donate.quickLabel}</p>
                    <div className="ph-cats">
                      {donate.categories.map((category, index) => (
                        <span key={category}>
                          {categoryIcons[index % categoryIcons.length]}
                          <i>{category}</i>
                        </span>
                      ))}
                    </div>
                  </div>
                  <PhoneNav active="donate" label={donate.navLabel} />
                </div>
              </div>

              {/* Identity screen */}
              <div className="phone phone-identity">
                <div className="phone-screen phone-screen-identity">
                  <PhoneStatus />
                  <PhoneAppBar name={brandName} />
                  <div className="ph-body">
                    <p className="ph-greeting">{identity.title}</p>
                    <p className="ph-sub">{identity.greeting}</p>

                    <div className="ph-id-card">
                      <div className="ph-id-top">
                        <Image
                          src="/brand/tawati-emblem-light.svg"
                          alt=""
                          width={222}
                          height={214}
                          className="ph-id-emblem"
                        />
                        <span className="ph-id-badge">{identity.cardBadge}</span>
                      </div>
                      <dl className="ph-id-rows">
                        <div>
                          <dt>{identity.nameLabel}</dt>
                          <dd>{identity.nameValue}</dd>
                        </div>
                        <div>
                          <dt>{identity.familyLabel}</dt>
                          <dd>{identity.familyValue}</dd>
                        </div>
                        <div>
                          <dt>{identity.idLabel}</dt>
                          <dd dir="ltr">{identity.idValue}</dd>
                        </div>
                      </dl>
                      <div className="ph-id-foot">
                        <span className="ph-id-chip" aria-hidden="true" />
                        <span className="ph-id-verified">
                          <ShieldIcon />
                          {identity.status}
                        </span>
                      </div>
                    </div>

                    <p className="ph-hint">
                      <ShieldIcon />
                      <span>{identity.hint}</span>
                    </p>
                  </div>
                  <PhoneNav active="identity" label={identity.navLabel} />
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
