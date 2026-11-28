"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, media } from "@toolkit/animations/gsap/gsap";

/** Subtle scroll entrance (≤ 32px travel). Children are always in the DOM (SSR). */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 32,
  stagger,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** When set, animates direct children in sequence instead of the wrapper. */
  stagger?: number;
  as?: "div" | "ul" | "ol" | "section";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(media.motionOK, () => {
        const el = ref.current!;
        const targets = stagger ? Array.from(el.children) : el;
        gsap.from(targets, {
          y,
          opacity: 0,
          duration: 1.1,
          delay,
          stagger,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: ref },
  );
  const T = Tag as "div";
  return (
    <T ref={ref} className={className}>
      {children}
    </T>
  );
}
