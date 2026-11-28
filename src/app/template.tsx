"use client";
import { useLayoutEffect, useRef, useState } from "react";

/**
 * Page transition for client-side navigation only. The first page load is untouched (no hidden
 * content for SEO/LCP, and the crest intro owns that moment). On later route changes a claret
 * curtain wipes off upward and the new page lifts in. Skipped with reduced motion.
 */
let navigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const [curtain, setCurtain] = useState(false);

  const ran = useRef(false);

  useLayoutEffect(() => {
    if (ran.current) return; // React strict-mode double invoke
    ran.current = true;
    if (!navigated) {
      navigated = true;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCurtain(true);
    content.current?.animate(
      [
        { opacity: 0, transform: "translate3d(0, 18px, 0)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 800, delay: 180, easing: "cubic-bezier(0.19, 1, 0.22, 1)", fill: "backwards" },
    );
  }, []);

  return (
    <>
      {curtain && (
        <div aria-hidden className="route-curtain pointer-events-none fixed inset-0 z-[60]">
          <span className="block h-full w-full bg-claret" onAnimationEnd={() => setCurtain(false)} />
        </div>
      )}
      <div ref={content}>{children}</div>
    </>
  );
}
