"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

interface GsapContext {
  revert: () => void;
}

/**
 * Global scroll effects powered by GSAP + ScrollTrigger (loaded lazily on the
 * client so the initial JS payload stays light).
 *
 * - `[data-reveal]` blocks fade / slide in the first time they enter the viewport.
 * - `[data-parallax]` images drift subtly while their frame scrolls through view.
 *
 * The setup waits for the hero intro to settle (the Hero dispatches
 * `tawati:intro-done`) so the GSAP/ScrollTrigger boot and its forced layout
 * never stutter the opening animation. When `prefers-reduced-motion: reduce`
 * is active the effect is skipped and all content remains visible.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let ctx: GsapContext | undefined;
    let started = false;
    let fallbackTimer = 0;
    let idleHandle = 0;

    const begin = () => {
      if (started || cancelled) return;
      started = true;
      idleHandle = 0;
      window.removeEventListener("tawati:intro-done", queueBegin);

      void (async () => {
        try {
          const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
            import("gsap"),
            import("gsap/ScrollTrigger"),
          ]);
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);

          ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
              const delay = Number.parseFloat(el.dataset.revealDelay ?? "0") || 0;
              gsap.to(el, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1.05,
                delay,
                ease: "power3.out",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              });
            });

            gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
              const amount = Number.parseFloat(el.dataset.parallax ?? "0.07") || 0.07;
              gsap.fromTo(
                el,
                { yPercent: -amount * 50 },
                {
                  yPercent: amount * 50,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el.parentElement ?? el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.6,
                  },
                },
              );
            });
          });

          ScrollTrigger.refresh();
        } catch {
          /* If GSAP fails to load, drop the capability class so all content stays visible. */
          document.documentElement.classList.remove("motion");
        }
      })();
    };

    // Boot GSAP during idle time after the hero has settled, so ScrollTrigger's
    // setup never competes with the intro animation or an immediate interaction.
    const queueBegin = () => {
      window.removeEventListener("tawati:intro-done", queueBegin);
      window.clearTimeout(fallbackTimer);
      if (cancelled) return;
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(begin, { timeout: 1400 });
      } else {
        fallbackTimer = window.setTimeout(begin, 380);
      }
    };

    const hasHero = Boolean(document.querySelector(".hero"));
    if (!hasHero || document.documentElement.dataset.heroIntro === "done") {
      queueBegin();
    } else {
      window.addEventListener("tawati:intro-done", queueBegin);
      fallbackTimer = window.setTimeout(queueBegin, 3200);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      if (idleHandle) window.cancelIdleCallback(idleHandle);
      window.removeEventListener("tawati:intro-done", queueBegin);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
