"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { images, type ImageKey } from "@/content/media";
import type { Dictionary, Locale, StoryCopy } from "@/content/types";
import type { LiveNewsItem } from "@/lib/news";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRightIcon, CloseIcon, ClockIcon } from "@/components/ui/Icon";

interface StoriesProps {
  locale: Locale;
  dict: Dictionary["stories"];
  live: LiveNewsItem[];
}

interface StoryEntry {
  key: string;
  tag: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  meta: string;
  localSrc?: string;
  localAlt?: string;
  localPosition?: string;
  remoteSrc?: string;
}

/** Editorial story → authentic local Tuti photograph. */
const LOCAL_IMAGES: Record<StoryCopy["image"], { key: ImageKey; position: string }> = {
  confluence: { key: "confluenceShore", position: "50% 58%" },
  alley: { key: "alley", position: "50% 38%" },
  fields: { key: "greenFields", position: "50% 50%" },
  bridge: { key: "bridgeFarms", position: "50% 46%" },
};

function StoryMedia({
  story,
  sizes,
}: {
  story: StoryEntry;
  sizes: string;
}) {
  if (story.localSrc) {
    return (
      <Image
        src={story.localSrc}
        alt={story.localAlt ?? ""}
        fill
        sizes={sizes}
        className="story-img"
        style={{ objectPosition: story.localPosition }}
      />
    );
  }
  if (story.remoteSrc) {
    return (
      // Live news images can come from any https host, so next/image is skipped on purpose.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={story.remoteSrc}
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="story-img story-img-remote"
      />
    );
  }
  return (
    <span className="story-fallback" aria-hidden="true">
      <Image src="/brand/tawati-emblem-light.svg" alt="" width={222} height={214} />
    </span>
  );
}

export function Stories({ locale, dict, live }: StoriesProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isEn = locale === "en";

  const editorial: StoryEntry[] = dict.items.map((item) => {
    const media = LOCAL_IMAGES[item.image] ?? LOCAL_IMAGES.confluence;
    const img = images[media.key];
    return {
      key: item.slug,
      tag: item.tag,
      title: item.title,
      excerpt: item.excerpt,
      paragraphs: item.body,
      meta: item.readTime,
      localSrc: img.src,
      localAlt: item.title,
      localPosition: media.position,
    };
  });

  const liveEntries: StoryEntry[] = live.map((item) => ({
    key: item.id,
    tag: item.tag,
    title: item.title,
    excerpt: item.excerpt,
    paragraphs: item.paragraphs,
    meta: item.date,
    remoteSrc: item.image || undefined,
  }));

  const isLive = liveEntries.length > 0;
  const stories = isLive ? liveEntries : editorial;
  const [featured, ...rest] = stories;
  const secondary = rest.slice(0, 5);
  const active = activeIndex !== null ? (stories[activeIndex] ?? null) : null;

  const openStory = useCallback((index: number) => setActiveIndex(index), []);
  const closeStory = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    else setActiveIndex(null);
  }, []);
  const handleDialogClose = useCallback(() => setActiveIndex(null), []);

  // Open the native modal dialog when a story is picked and lock page scrolling.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("no-scroll");
    return () => document.documentElement.classList.remove("no-scroll");
  }, [activeIndex]);

  // Backdrop click closes the dialog (clicks inside the panel don't reach the dialog itself).
  const handleDialogClick = useCallback((event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) closeStory();
  }, [closeStory]);

  if (!featured) return null;

  const renderMeta = (story: StoryEntry) => (
    <div className="story-meta">
      <span className="story-tag">{story.tag}</span>
      <span className="story-time">
        <ClockIcon />
        {story.meta}
      </span>
    </div>
  );

  return (
    <section id="news" className="section stories" aria-labelledby="stories-title">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal as="p" className="kicker">
              {dict.kicker}
            </Reveal>
            <Reveal as="h2" id="stories-title" delay={0.06} className="section-title mt-4 max-w-[18ch]">
              {dict.title}
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal as="p" delay={0.1} className="section-lead">
              {dict.lead}
            </Reveal>
            <Reveal as="p" delay={0.16} className="stories-badge">
              <span className={isLive ? "chip chip-live" : "chip chip-soft"}>
                <span className="stories-badge-dot" aria-hidden="true" />
                {isLive ? dict.liveBadge : isEn ? "Editorial" : "محتوى تحريري"}
              </span>
            </Reveal>
          </div>
        </div>

        <div className={`stories-layout mt-12${secondary.length === 0 ? " is-single" : ""}`}>
          <Reveal as="article" className="story-card story-featured">
            <div className="story-media frame">
              <StoryMedia story={featured} sizes="(max-width: 1024px) 92vw, 58vw" />
              <span className="story-featured-badge">{isLive ? dict.liveBadge : dict.featured}</span>
            </div>
            <div className="story-card-body">
              {renderMeta(featured)}
              <h3 className="story-title story-title-lg">
                <button
                  type="button"
                  className="story-open"
                  onClick={() => openStory(0)}
                  aria-haspopup="dialog"
                >
                  {featured.title}
                </button>
              </h3>
              <p className="story-excerpt">{featured.excerpt}</p>
              <span className="story-more" aria-hidden="true">
                {dict.readStory}
                <ArrowRightIcon className="arrow-icon" />
              </span>
            </div>
          </Reveal>

          {secondary.length > 0 ? (
            <div className="story-stack">
              {secondary.map((story, index) => (
                <Reveal
                  key={story.key}
                  as="article"
                  delay={0.05 * (index + 1)}
                  className="story-card story-compact"
                >
                  <div className="story-media frame">
                    <StoryMedia story={story} sizes="(max-width: 1024px) 34vw, 18vw" />
                  </div>
                  <div className="story-card-body">
                    {renderMeta(story)}
                    <h3 className="story-title">
                      <button
                        type="button"
                        className="story-open"
                        onClick={() => openStory(index + 1)}
                        aria-haspopup="dialog"
                      >
                        {story.title}
                      </button>
                    </h3>
                    <p className="story-excerpt story-excerpt-clamp">{story.excerpt}</p>
                    <span className="story-more" aria-hidden="true">
                      {dict.readStory}
                      <ArrowRightIcon className="arrow-icon" />
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>

        <Reveal as="p" delay={0.05} className="stories-note">
          {isLive ? dict.liveBadge : dict.editorialNote}
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        className="story-dialog"
        aria-labelledby={active ? "story-dialog-title" : undefined}
        onClose={handleDialogClose}
        onClick={handleDialogClick}
      >
        {active ? (
          <div className="story-dialog-inner">
            <div className="story-dialog-media">
              <StoryMedia story={active} sizes="(max-width: 768px) 94vw, 680px" />
              <button type="button" className="story-dialog-close" onClick={closeStory} aria-label={dict.close}>
                <CloseIcon />
              </button>
            </div>
            <div className="story-dialog-body">
              {renderMeta(active)}
              <h2 id="story-dialog-title" className="story-dialog-title">
                {active.title}
              </h2>
              <div className="story-dialog-text">
                {active.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <p className="story-dialog-foot">{isLive ? dict.liveBadge : dict.editorialNote}</p>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
