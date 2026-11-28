"use client";
import { useRef } from "react";
import { gsap, useGSAP, media } from "@toolkit/animations/gsap/gsap";
import { teamNumbers } from "@/content/history";

/**
 * The original "North Lancs team numbers" table, presented as a bar chart. It is still a real
 * <table> (season → teams), so screen readers and search engines get the same data as before.
 */
export function TeamNumbersChart() {
  const ref = useRef<HTMLDivElement>(null);
  const max = Math.max(...teamNumbers.map((r) => r.teams));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(media.motionOK, () => {
        gsap.from(".bar-fill", {
          scaleX: 0,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.04,
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        });
        gsap.from(".bar-value", {
          opacity: 0,
          duration: 0.8,
          stagger: 0.04,
          delay: 0.4,
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="history-table-wrap" role="region" aria-label="North Lancs team counts by season" tabIndex={0}>
      <table className="w-full border-collapse">
        <thead className="sr-only">
          <tr>
            <th scope="col">Season</th>
            <th scope="col">Teams</th>
          </tr>
        </thead>
        <tbody>
          {teamNumbers.map((r) => (
            <tr key={r.season} className="group">
              <th
                scope="row"
                className="tabular w-20 py-[5px] pr-4 text-left text-[0.8rem] font-semibold text-subtle transition-colors group-hover:text-ink md:w-24"
              >
                {r.season}
              </th>
              <td className="py-[5px]">
                <div className="flex items-center gap-3">
                  <div className="relative h-6 flex-1 md:h-7">
                    <div
                      className="bar-fill absolute inset-y-0 left-0 origin-left rounded-r-[2px] bg-gradient-to-r from-claret to-accent transition-[filter] group-hover:brightness-125"
                      style={{ width: `${(r.teams / max) * 100}%` }}
                    />
                  </div>
                  <span className="bar-value display tabular w-10 text-right text-[1.35rem] leading-none">{r.teams}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
