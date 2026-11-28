"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const items = [
  { id: "overview", label: "Overview" },
  { id: "ground", label: "Ground history" },
  { id: "team-numbers", label: "North Lancs team numbers" },
  { id: "honours", label: "Honours & competition history" },
];

/** "On this page" navigation with a scroll-spy indicator. */
export function HistoryToc() {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="history-toc">
      <h2 className="eyebrow text-subtle">On this page</h2>
      <ul className="mt-5 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-line lg:pb-0">
        {items.map((item, i) => {
          const on = active === item.id;
          return (
            <li key={item.id} className="relative shrink-0">
              {on && (
                <motion.span
                  layoutId="toc-indicator"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-ink lg:inset-y-0 lg:left-[-1px] lg:right-auto lg:w-[2px] lg:rounded-none lg:bg-sky-bright"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`relative flex items-baseline gap-3 whitespace-nowrap rounded-full border border-line px-4 py-2 text-sm transition-colors lg:rounded-none lg:border-0 lg:px-5 lg:py-2.5 ${
                  on ? "text-canvas lg:text-ink" : "text-subtle hover:text-ink"
                }`}
              >
                <span className="tabular hidden text-[0.7rem] lg:inline">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
