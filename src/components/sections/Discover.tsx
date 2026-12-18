import Image from "next/image";
import { images } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { PinIcon } from "@/components/ui/Icon";

interface DiscoverProps {
  locale: Locale;
  dict: Dictionary["discover"];
}

/** Approximate location of Tuti Island in the NASA ISS frame (percent). */
const TUTI_MARKER = { left: "40.4%", top: "26.4%" };

export function Discover({ dict }: DiscoverProps) {
  const chapterMedia = [
    { ...images.confluenceShore, position: "50% 55%" },
    { ...images.bridgeFarms, position: "50% 45%" },
    { ...images.greenFields, position: "50% 50%" },
    { ...images.villageCenter, position: "50% 45%" },
  ];

  return (
    <section id="island" className="section discover" aria-labelledby="discover-title">
      <div className="container-x">
        {/* Intro */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal as="p" className="kicker">
              {dict.kicker}
            </Reveal>
            <Reveal as="h2" id="discover-title" delay={0.06} className="section-title mt-4 max-w-[19ch]">
              {dict.title}
            </Reveal>
          </div>
          <Reveal as="p" delay={0.12} className="section-lead lg:col-span-5">
            {dict.lead}
          </Reveal>
        </div>

        {/* Key facts */}
        <dl className="discover-facts mt-12">
          {dict.facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 0.07} className="discover-fact">
              <dt className="discover-fact-label">{fact.label}</dt>
              <dd className="discover-fact-value">{fact.value}</dd>
            </Reveal>
          ))}
        </dl>

        {/* Main aerial + satellite map card */}
        <div className="discover-feature mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal variant="zoom" className="lg:col-span-8">
            <figure className="discover-main frame">
              <Image
                src={images.farmsAerial.src}
                alt={dict.mainAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 62vw"
                className="parallax-img object-cover"
                data-parallax="0.055"
              />
              <figcaption className="discover-caption">
                <PinIcon />
                <span>{dict.mainCaption}</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.12} variant="up" className="lg:col-span-4">
            <figure className="discover-map card-soft">
              <div className="discover-map-frame">
                <Image
                  src={images.satellite.src}
                  alt={dict.mapAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 30vw"
                  className="object-cover"
                />
                <span className="discover-map-pin" style={{ left: TUTI_MARKER.left, top: TUTI_MARKER.top }}>
                  <span className="discover-map-pin-ring" aria-hidden="true" />
                  <span className="discover-map-pin-dot" aria-hidden="true" />
                  <span className="discover-map-pin-label">{dict.mapMarker}</span>
                </span>
              </div>
              <figcaption className="discover-map-body">
                <h3>{dict.mapTitle}</h3>
                <p>{dict.mapBody}</p>
                <span className="credit">{dict.mapCaption}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Editorial chapters */}
        <div className="discover-chapters mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {dict.chapters.map((chapter, index) => {
            const media = chapterMedia[index] ?? chapterMedia[0];
            return (
              <Reveal key={chapter.no} as="article" delay={(index % 2) * 0.08} className="chapter-card card-soft">
                <div className="chapter-media frame">
                  <Image
                    src={media.src}
                    alt={chapter.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, 45vw"
                    className="parallax-img object-cover"
                    style={{ objectPosition: media.position }}
                    data-parallax="0.05"
                  />
                  <span className="chapter-no" dir="ltr" aria-hidden="true">
                    {chapter.no}
                  </span>
                </div>
                <div className="chapter-body">
                  <h3 className="chapter-title">{chapter.title}</h3>
                  <p className="chapter-text">{chapter.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Archive drawing */}
        <Reveal variant="fade" className="discover-archive mt-6">
          <div className="archive-card">
            <div className="archive-media frame">
              <Image
                src={images.tinneDrawing.src}
                alt={dict.archive.alt}
                fill
                sizes="(max-width: 900px) 92vw, 44vw"
                className="archive-img"
              />
            </div>
            <div className="archive-body">
              <p className="kicker kicker-ink">{dict.archive.kicker}</p>
              <h3 className="archive-title">{dict.archive.title}</h3>
              <p className="archive-text">{dict.archive.body}</p>
              <p className="credit">{dict.archive.caption}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
