import type { CSSProperties, ElementType, ReactNode } from "react";

interface RevealProps {
  as?: ElementType;
  /** Seconds of delay for the reveal animation. */
  delay?: number;
  variant?: "up" | "fade" | "zoom";
  className?: string;
  id?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Marks a block for the GSAP ScrollTrigger reveal handled by `RevealObserver`.
 * Without JS (or with reduced motion) the content is simply visible.
 */
export function Reveal({ as: Tag = "div", delay = 0, variant = "up", ...rest }: RevealProps) {
  return <Tag data-reveal={variant === "up" ? "" : variant} data-reveal-delay={delay || undefined} {...rest} />;
}
