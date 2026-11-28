import type { CSSProperties, ReactNode } from "react";
import { cn } from "@toolkit/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds per loop. Lower = faster. */
  duration?: number;
  reverse?: boolean;
  vertical?: boolean;
  pauseOnHover?: boolean;
  /** Fade the edges with a mask. */
  fade?: boolean;
  /** Gap between items (any CSS length). */
  gap?: string;
};

/**
 * Infinite marquee in pure CSS (no JS, runs on the compositor, SSR-friendly).
 * Content is rendered twice; the second copy is aria-hidden. Stops for reduced motion.
 * Keyframes `tk-marquee-x` / `tk-marquee-y` live in styles/toolkit.css.
 */
export function Marquee({
  children,
  className,
  duration = 40,
  reverse,
  vertical,
  pauseOnHover = true,
  fade = true,
  gap = "2.5rem",
}: Props) {
  const track = cn(
    "flex shrink-0 [gap:var(--gap)] motion-safe:animate-[var(--anim)_var(--duration)_linear_infinite]",
    vertical ? "flex-col" : "flex-row",
    reverse && "[animation-direction:reverse]",
    pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
  );
  return (
    <div
      className={cn(
        "group/marquee flex overflow-hidden [gap:var(--gap)]",
        vertical ? "flex-col" : "flex-row",
        fade &&
          (vertical
            ? "[mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)]"
            : "[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"),
        className,
      )}
      style={
        {
          "--gap": gap,
          "--duration": `${duration}s`,
          "--anim": vertical ? "tk-marquee-y" : "tk-marquee-x",
        } as CSSProperties
      }
    >
      <div className={track}>{children}</div>
      <div className={track} aria-hidden>
        {children}
      </div>
    </div>
  );
}
