"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { images } from "@/content/media";
import type { Dictionary, Locale } from "@/content/types";
import { ArrowRightIcon, ReplayIcon } from "@/components/ui/Icon";
import { LineField } from "./LineField";

interface HeroProps {
  locale: Locale;
  dict: Pick<Dictionary, "hero" | "a11y" | "brand">;
}

const DURATION = 2100;
/** Extra hold before the intro starts opening the pill ("egg"). */
const INTRO_START_DELAY = 900;
const PHONE_QUERY = "(max-width: 860px)";
/** Fixed WAAPI parts of the reference intro; mirrors the CSS defaults. */
const PILL_RATIO_W = 3.2;
const PILL_RATIO_H = 1.62;
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Hero({ dict }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const titleLineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const motionRef = useRef(false);
  const animsRef = useRef<Animation[]>([]);

  /**
   * Builds the WAAPI intro from the wild-pill-hero reference: a hairline opens
   * into a stadium pill (horizontally on desktop, vertically on phones), the
   * word slides apart, the paper lines fade in, the nav drops and the editorial
   * footer bar rises.
   */
  const runIntro = useCallback((delay = 0, reverse = false): Animation[] => {
    const root = rootRef.current;
    const pill = pillRef.current;
    const lockup = lockupRef.current;
    if (!root || !pill || !lockup) return [];

    const phone = window.matchMedia(PHONE_QUERY).matches;
    const fs = Number.parseFloat(getComputedStyle(lockup).fontSize) || 120;
    const available = Math.max(2, pill.getBoundingClientRect().width);
    const phoneHeight = available / 1.85;

    const timing: KeyframeAnimationOptions = {
      duration: DURATION,
      delay,
      fill: reverse ? "forwards" : "both",
      direction: reverse ? "reverse" : "normal",
    };
    const list: Animation[] = [];
    const add = (el: Element | null, frames: Keyframe[], opts: KeyframeAnimationOptions = timing) => {
      if (el) list.push(el.animate(frames, opts));
    };

    // 1. The pill: width opens on desktop, height opens on phones.
    add(
      pill,
      phone
        ? [
            { height: "1.5px", offset: 0 },
            { height: "1.5px", offset: 0.14, easing: "cubic-bezier(0.5,0,0.3,1)" },
            { height: `${phoneHeight * 0.1}px`, offset: 0.3, easing: "cubic-bezier(0.45,0,0.3,1)" },
            { height: `${phoneHeight * 0.55}px`, offset: 0.58, easing: "cubic-bezier(0.4,0,0.2,1)" },
            { height: `${phoneHeight}px`, offset: 1 },
          ]
        : [
            { width: `${fs * 0.012}px`, offset: 0 },
            { width: `${fs * 0.012}px`, offset: 0.14, easing: "cubic-bezier(0.5,0,0.3,1)" },
            { width: `${fs * 0.16}px`, offset: 0.3, easing: "cubic-bezier(0.45,0,0.3,1)" },
            { width: `${fs * PILL_RATIO_H}px`, offset: 0.58, easing: "cubic-bezier(0.4,0,0.2,1)" },
            { width: `${fs * PILL_RATIO_W}px`, offset: 1 },
          ],
    );

    // 2. The word / pill lockup breathes apart. On phones the whole word sits
    //    above the pill, so only the row gap opens; on desktop the column gap
    //    between the two word parts and the pill opens.
    const gapProp = phone ? "rowGap" : "columnGap";
    add(
      lockup,
      phone
        ? [
            { [gapProp]: "0.03em" },
            { [gapProp]: "0.03em", offset: 0.14, easing: "cubic-bezier(0.45,0,0.3,1)" },
            { [gapProp]: "0.07em", offset: 0.58, easing: "cubic-bezier(0.4,0,0.2,1)" },
            { [gapProp]: "0.1em" },
          ]
        : [
            { [gapProp]: "0.026em" },
            { [gapProp]: "0.026em", offset: 0.14, easing: "cubic-bezier(0.45,0,0.3,1)" },
            { [gapProp]: "0.05em", offset: 0.58, easing: "cubic-bezier(0.4,0,0.2,1)" },
            { [gapProp]: "0.085em" },
          ],
    );

    // 3. Hairline → pill reveal mask, line fades away.
    add(pill, [
      {
        clipPath: phone ? "inset(0 50% 0 50%)" : "inset(50% 0 50% 0)",
        offset: 0,
        easing: "cubic-bezier(0.3,0,0.2,1)",
      },
      { clipPath: "inset(0% 0 0% 0)", offset: 0.14 },
      { clipPath: "inset(0% 0 0% 0)" },
    ]);
    add(lineRef.current, [
      { opacity: 1 },
      { opacity: 1, offset: 0.14 },
      { opacity: 0, offset: 0.3 },
      { opacity: 0 },
    ]);

    // 4. Paper backdrop + flowing lines + glow fade in behind.
    add(bgRef.current, [
      { opacity: 0 },
      { opacity: 0, offset: 0.45 },
      { opacity: 1, offset: 0.78 },
      { opacity: 1 },
    ]);
    add(glowRef.current, [
      { opacity: 0 },
      { opacity: 0, offset: 0.5 },
      { opacity: 1, offset: 0.85 },
      { opacity: 1 },
    ]);
    add(kickerRef.current, [
      { opacity: 0, transform: "translateY(10px)" },
      { opacity: 0, transform: "translateY(10px)", offset: 0.68, easing: "cubic-bezier(0.2,0.8,0.2,1)" },
      { opacity: 1, transform: "translateY(0)", offset: 0.92 },
      { opacity: 1, transform: "translateY(0)" },
    ]);

    // 5. Navigation slides down.
    add(document.querySelector("[data-header-bar]"), [
      { transform: "translateY(-140%)", opacity: 0 },
      { transform: "translateY(-140%)", opacity: 0, offset: 0.5, easing: "cubic-bezier(0.2,0.8,0.2,1)" },
      { transform: "translateY(0)", opacity: 1, offset: 0.86 },
      { transform: "translateY(0)", opacity: 1 },
    ]);

    // 6. Headline lines rise out of their masks.
    titleLineRefs.current.forEach((span, index) => {
      if (!span) return;
      add(
        span,
        [
          { transform: "translate3d(0, 112%, 0)" },
          { transform: "translate3d(0, 112%, 0)", offset: 0.36, easing: "cubic-bezier(0.16,1,0.3,1)" },
          { transform: "translate3d(0, 0, 0)", offset: 0.82 },
          { transform: "translate3d(0, 0, 0)" },
        ],
        {
          duration: DURATION,
          delay: delay + index * 110,
          fill: reverse ? "forwards" : "both",
          direction: reverse ? "reverse" : "normal",
        },
      );
    });

    // 7. Editorial footer bar rises, rule draws across, pill controls appear.
    add(footRef.current, [
      { transform: "translateY(160%)", opacity: 0 },
      { transform: "translateY(160%)", opacity: 0, offset: 0.52, easing: "cubic-bezier(0.2,0.8,0.2,1)" },
      { transform: "translateY(0)", opacity: 1, offset: 0.9 },
      { transform: "translateY(0)", opacity: 1 },
    ]);
    add(ruleRef.current, [
      { transform: "scaleX(0)" },
      { transform: "scaleX(0)", offset: 0.4, easing: "cubic-bezier(0.3,0,0.1,1)" },
      { transform: "scaleX(1)", offset: 0.95 },
      { transform: "scaleX(1)" },
    ]);
    add(controlsRef.current, [
      { opacity: 0 },
      { opacity: 0, offset: 0.82 },
      { opacity: 1 },
    ]);

    return list;
  }, []);

  const finishIntro = useCallback((root: HTMLElement) => {
    root.classList.remove("is-motion");
    document.documentElement.dataset.heroIntro = "done";
    window.dispatchEvent(new CustomEvent("tawati:intro-done"));
  }, []);

  // Kick off the intro once fonts are ready (or after a short safety timeout).
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      motionRef.current = false;
      finishIntro(root);
      return;
    }

    motionRef.current = true;
    delete document.documentElement.dataset.heroIntro;
    root.classList.add("is-motion");

    let cancelled = false;
    let settled = false;

    const begin = () => {
      if (cancelled || settled) return;
      animsRef.current.forEach((anim) => anim.cancel());
      const list = runIntro(INTRO_START_DELAY);
      animsRef.current = list;
      const first = list[0];
      if (!first) {
        finishIntro(root);
        return;
      }
      first.finished
        .then(() => {
          if (cancelled || settled) return;
          list.forEach((anim) => anim.cancel());
          animsRef.current = [];
          finishIntro(root);
        })
        .catch(() => {
          /* animation was cancelled (resize / replay / unmount) */
        });
    };

    const fontsReady: Promise<unknown> =
      typeof document !== "undefined" && document.fonts?.ready ? document.fonts.ready : Promise.resolve();
    const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, 700));
    Promise.race([fontsReady, timeout]).then(begin);

    const onResize = () => {
      settled = true;
      animsRef.current.forEach((anim) => anim.cancel());
      animsRef.current = [];
      finishIntro(root);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      animsRef.current.forEach((anim) => anim.cancel());
      animsRef.current = [];
      root.classList.remove("is-motion");
      delete document.documentElement.dataset.heroIntro;
    };
  }, [runIntro, finishIntro]);

  // Replay: collapse back to the hairline, then open the intro again.
  const handleReplay = useCallback(() => {
    const root = rootRef.current;
    if (!root || !motionRef.current) return;
    animsRef.current.forEach((anim) => anim.cancel());
    animsRef.current = [];
    delete document.documentElement.dataset.heroIntro;
    const back = runIntro(0, true);
    if (back.length === 0) {
      finishIntro(root);
      return;
    }
    animsRef.current = back;
    back[0].finished
      .then(() => {
        if (rootRef.current !== root) return;
        root.classList.add("is-motion");
        back.forEach((anim) => anim.cancel());
        // Flush styles so the forward animation starts from the hairline state.
        void root.offsetWidth;
        const forward = runIntro(INTRO_START_DELAY - 200);
        animsRef.current = forward;
        forward[0]?.finished
          .then(() => {
            if (rootRef.current !== root) return;
            forward.forEach((anim) => anim.cancel());
            animsRef.current = [];
            finishIntro(root);
          })
          .catch(() => {});
      })
      .catch(() => {});
  }, [runIntro, finishIntro]);

  return (
    <section id="home" ref={rootRef} className="hero" aria-labelledby="hero-title">
      <div ref={bgRef} className="hero-bg" aria-hidden="true">
        <LineField />
      </div>
      <div ref={glowRef} className="hero-glow" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-stage">
          <p ref={kickerRef} className="hero-kicker">
            {dict.brand.tagline}
          </p>

          <div ref={lockupRef} className="hero-lockup">
            {/* Desktop: "تو" + pill + "اتي". Phones: the whole word sits on
                one row and the pill opens directly below it. */}
            <div className="hero-words">
              <span className="hero-word hero-word-start" aria-hidden="true">
                {dict.hero.wordParts[0]}
              </span>
              <span className="hero-word hero-word-end" aria-hidden="true">
                {dict.hero.wordParts[1]}
              </span>
            </div>
            <div ref={pillRef} className="hero-pill">
              <div className="hero-pill-media" role="img" aria-label={dict.hero.sceneNote}>
                {/* Static photograph — no WebGL scene. The pill starts as a hairline
                    in the intro, so neither photo is the LCP element. `loading="lazy"`
                    keeps the browser from firing React's automatic bulk preload (which
                    warns as "unused" for whichever orientation is hidden at the current
                    breakpoint) and avoids downloading the unused orientation on phones. */}
                <Image
                  src={images.heroPoster.src}
                  alt=""
                  fill
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 860px) 92vw, 40vw"
                  className="hero-poster hero-poster-landscape"
                />
                <Image
                  src={images.heroPosterPortrait.src}
                  alt=""
                  fill
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 860px) 92vw, 40vw"
                  className="hero-poster hero-poster-portrait"
                />
              </div>
              <span ref={lineRef} className="hero-pill-line" aria-hidden="true" />
              <div ref={controlsRef} className="hero-pill-controls">
                <button
                  type="button"
                  className="hero-ctrl hero-ctrl-replay"
                  onClick={handleReplay}
                  aria-label={dict.a11y.replayIntro}
                  title={dict.a11y.replayIntro}
                >
                  <ReplayIcon />
                </button>
              </div>
            </div>
          </div>

          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              {dict.hero.headlineLines.map((line, index) => (
                <span key={line} className={`hero-title-line${index === 1 ? " is-accent" : ""}`}>
                  <span
                    ref={(el) => {
                      titleLineRefs.current[index] = el;
                    }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>
        </div>

        <div ref={footRef} className="hero-foot">
          <p className="hero-lede">{dict.hero.supporting}</p>
          <span ref={ruleRef} className="hero-rule" aria-hidden="true" />
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href="#identity">
              {dict.hero.ctaPrimary}
              <ArrowRightIcon className="arrow-icon btn-ico" />
            </a>
            <a className="btn btn-outline btn-lg" href="#island">
              {dict.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
