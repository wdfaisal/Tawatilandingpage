"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { images } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { Reveal } from "@/components/motion/Reveal";
import { ChevronDownIcon } from "@/components/ui/Icon";

interface HeritageProps {
  locale: Locale;
  dict: Dictionary["heritage"];
}

interface GsapContext {
  revert: () => void;
}

/** Authentic Tuti photographs paired with the three heritage chapters. */
const SLIDE_IMAGES = [
  { ...images.farmsAerial, position: "50% 50%" },
  { ...images.shopkeeper, position: "50% 32%" },
  { ...images.alley, position: "50% 52%" },
];

export function Heritage({ dict }: HeritageProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();
  const slideCount = SLIDE_IMAGES.length;

  // As each chapter scrolls through the reading line, the sticky viewer
  // cross-fades to its photograph. Skipped entirely with reduced motion —
  // the chapter buttons remain fully usable.
  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let ctx: GsapContext | undefined;

    (async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-heritage-slide]"));
          slides.forEach((slide, index) => {
            ScrollTrigger.create({
              trigger: slide,
              start: "top 56%",
              end: "bottom 56%",
              onEnter: () => setActive(index),
              onEnterBack: () => setActive(index),
            });
          });
        }, root);
      } catch {
        /* Without GSAP the viewer simply stays on the selected chapter. */
      }
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduced]);

  const current = Math.min(active, slideCount - 1);

  return (
    <section id="heritage" ref={rootRef} className="section heritage" aria-labelledby="heritage-title">
      <div className="heritage-glow" aria-hidden="true" />
      <div className="container-x relative">
        <div className="heritage-head">
          <div>
            <Reveal as="p" className="kicker kicker-light">
              {dict.kicker}
            </Reveal>
            <Reveal as="h2" id="heritage-title" delay={0.06} className="section-title section-title-light mt-4 max-w-[22ch]">
              {dict.title}
            </Reveal>
          </div>
          <Reveal as="p" delay={0.1} className="section-lead section-lead-light">
            {dict.lead}
          </Reveal>
        </div>

        <div className="heritage-stage mt-12">
          <div className="heritage-media-col">
            <div className="heritage-viewer frame">
              {dict.slides.map((slide, index) => (
                <div
                  key={slide.no}
                  className="heritage-layer"
                  data-active={index === current ? "true" : "false"}
                  aria-hidden={index === current ? undefined : true}
                >
                  <Image
                    src={SLIDE_IMAGES[index]?.src ?? SLIDE_IMAGES[0].src}
                    alt={index === current ? slide.imageAlt : ""}
                    fill
                    sizes="(max-width: 1024px) 92vw, 46vw"
                    className="heritage-img"
                    style={{ objectPosition: SLIDE_IMAGES[index]?.position ?? "50% 50%" }}
                  />
                </div>
              ))}
              <div className="heritage-viewer-shade" aria-hidden="true" />
              <div className="heritage-viewer-label">
                <span className="heritage-viewer-no" dir="ltr">
                  {dict.slides[current]?.no}
                </span>
                <span className="heritage-viewer-title">{dict.slides[current]?.title}</span>
              </div>
              <div className="heritage-viewer-dots" aria-hidden="true">
                {dict.slides.map((slide, index) => (
                  <span key={slide.no} data-on={index === current ? "true" : "false"} />
                ))}
              </div>
            </div>
            <p className="heritage-hint">
              <ChevronDownIcon className="heritage-hint-ico" />
              <span>{dict.hint}</span>
            </p>
          </div>

          <div className="heritage-slides">
            {dict.slides.map((slide, index) => (
              <Reveal
                key={slide.no}
                delay={index * 0.06}
                data-heritage-slide
                className={`heritage-slide${index === current ? " is-active" : ""}`}
              >
                <button
                  type="button"
                  className="heritage-slide-btn"
                  onClick={() => setActive(index)}
                  aria-pressed={index === current}
                >
                  <span className="heritage-slide-no" dir="ltr">
                    {slide.no}
                  </span>
                  <span className="heritage-slide-copy">
                    <span className="heritage-slide-title">{slide.title}</span>
                    <span className="heritage-slide-body">{slide.body}</span>
                  </span>
                  <span className="heritage-slide-mark" aria-hidden="true" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
