"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import type { LenisOptions } from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@toolkit/animations/gsap/gsap";

type Props = {
  children: ReactNode;
  /** Lenis options. Defaults are tuned for a calm, premium feel. */
  options?: LenisOptions;
};

/**
 * Smooth scrolling for the whole page, driven by GSAP's ticker so Lenis and ScrollTrigger
 * share one requestAnimationFrame loop (no drift, no double rAF).
 *
 * - Lenis runs in `root` mode: it scrolls the real window, so ScrollTrigger, position:sticky,
 *   anchors and the browser scrollbar keep working.
 * - Every Lenis scroll tick calls ScrollTrigger.update().
 * - Reduced-motion users get native scrolling (Lenis is not started).
 * - Unmount removes the ticker callback and destroys Lenis.
 */
export function SmoothScroll({ children, options }: Props) {
  const lenisRef = useRef<LenisRef>(null);
  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) return;
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [reduced]);

  // Fonts and late images change layout: recalculate trigger positions once they settle.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.1, wheelMultiplier: 1, anchors: true, ...options }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

/** Programmatic scrolling that respects Lenis when present, with a native fallback. */
export function useScrollTo() {
  const lenis = useLenis();
  return (target: string | number | HTMLElement, opts: { offset?: number; duration?: number } = {}) => {
    if (lenis) return lenis.scrollTo(target, { offset: opts.offset ?? 0, duration: opts.duration ?? 1.4 });
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (typeof el === "number") window.scrollTo({ top: el, behavior: "smooth" });
    else (el as HTMLElement | null)?.scrollIntoView({ behavior: "smooth" });
  };
}

/** Stop/start Lenis, e.g. while a modal or mobile menu is open. */
export function useLockScroll(locked: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!locked) return;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
    };
  }, [locked, lenis]);
}

export { useLenis };
