"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/*
 * Club-crest intro built on ReactDrops' Liquid Glass Logo (src/components/liquid-glass-logo):
 * a droplet forms into a glass lens over the crest, then the glass and ripples clear and the
 * original crest is left untouched (logoColor="original", ending="logo").
 *
 * When it shows: once per browser session, on whichever page the visitor lands on. Never on
 * internal navigation (this component lives in the root layout, which does not remount), never
 * on reload within the session, never with prefers-reduced-motion. Decided by INTRO_SCRIPT
 * (src/lib/intro.ts) in <head> before first paint, so returning visitors never see a flash.
 */

const LiquidGlassLogo = dynamic(
  () => import("./liquid-glass-logo/liquid-glass-logo").then((m) => m.LiquidGlassLogo),
  { ssr: false },
);

/** Seconds at speed 1 until the crest sequence settles (renderer: 1.75s on a dark page). */
const SEQUENCE = 1.85;
/** If WebGL never reports ready (slow device, no WebGL2), leave after this many ms. */
const READY_TIMEOUT = 2600;

export function IntroLoader() {
  const [state, setState] = useState<"pending" | "playing" | "leaving" | "gone">("pending");
  const finishing = useRef(false);

  const finish = useCallback(() => {
    if (finishing.current) return;
    finishing.current = true;
    setState("leaving");
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("intro-skip")) {
      setState("gone");
      window.dispatchEvent(new Event("mo:intro-done"));
      return;
    }
    setState("playing");
    const t = window.setTimeout(finish, READY_TIMEOUT + SEQUENCE * 1000);
    return () => window.clearTimeout(t);
  }, [finish]);

  // Once the canvas is ready, wait for the reveal to settle, then hand over to the site.
  useEffect(() => {
    if (state !== "playing") return;
    let raf = 0;
    let readyAt = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const el = document.querySelector(".intro .liquid-glass-logo[data-liquid-glass-ready]");
      if (el && !readyAt) readyAt = now;
      // Hold the settled crest briefly so it registers before the wipe.
      if (readyAt && now - readyAt > SEQUENCE * 1000 + 550) return finish();
      if (!readyAt && now - started > READY_TIMEOUT) return finish();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state, finish]);

  if (state === "gone") return null;

  return (
    <AnimatePresence
      onExitComplete={() => {
        setState("gone");
        document.documentElement.classList.add("intro-done");
        window.dispatchEvent(new Event("mo:intro-done"));
      }}
    >
      {state !== "leaving" && (
        <motion.div
          key="intro"
          className="intro"
          aria-hidden="true"
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
        >
          <motion.div
            className="absolute inset-0"
            exit={{ scale: 0.92, opacity: 0.4, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          >
            {state === "playing" && (
              <LiquidGlassLogo
                logo="/images/middleton-overton-sports-fc-crest.png"
                logoColor="original"
                ending="logo"
                tile={false}
                logoSize={360}
                logoScale={0.7}
                background="#000000"
                depth={1.5}
                bloom={0.5}
                maxDpr={2}
                height="100%"
                aria-label="Middleton & Overton Sports FC crest"
              />
            )}
          </motion.div>
          <p className="eyebrow pointer-events-none absolute inset-x-0 bottom-[12vh] text-center text-[0.65rem] tracking-[0.4em] text-white/55">
            Middleton &amp; Overton Sports FC
          </p>
          <button
            type="button"
            onClick={finish}
            tabIndex={-1}
            className="eyebrow absolute right-5 bottom-5 rounded-full border border-white/20 px-4 py-2.5 text-[0.62rem] text-white/70 transition hover:border-white/60 hover:text-white"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Resolves when the intro has finished (or immediately if it was skipped). */
export function onIntroDone(cb: () => void) {
  const html = document.documentElement;
  if (html.classList.contains("intro-skip") || html.classList.contains("intro-done")) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("mo:intro-done", handler, { once: true });
  return () => window.removeEventListener("mo:intro-done", handler);
}
