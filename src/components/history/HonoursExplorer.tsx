"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { honours, type Honour } from "@/content/history";

/*
 * The original "Honours & competition history" tables, one per era, with a filter on top.
 * "All records" (the default, and what the server renders) shows every row exactly as the
 * original page did. Filters only hide rows; nothing is counted, summarised or reworded.
 */
const filters = [
  { id: "all", label: "All records", test: () => true },
  { id: "winners", label: "Winners", test: (r: Honour) => r.result === "Winners" },
  { id: "promoted", label: "Promoted", test: (r: Honour) => r.result.includes("promoted") },
  { id: "runner-up", label: "Runner-up", test: (r: Honour) => r.result === "Runner-up" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function ResultBadge({ result }: { result: string }) {
  const tone =
    result === "Winners"
      ? "bg-accent text-white"
      : result.includes("promoted")
        ? "bg-sky/15 text-sky-bright ring-1 ring-inset ring-sky/40"
        : result === "Runner-up"
          ? "bg-ink/10 text-ink ring-1 ring-inset ring-ink/25"
          : "text-subtle ring-1 ring-inset ring-line";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.06em] ${tone}`}>
      {result}
    </span>
  );
}

export function HonoursExplorer() {
  const [filter, setFilter] = useState<FilterId>("all");
  const test = filters.find((f) => f.id === filter)!.test;
  const eras = useMemo(
    () => honours.map((era) => ({ ...era, rows: era.rows.filter(test) })).filter((e) => e.rows.length > 0),
    [test],
  );

  return (
    <div>
      <div role="group" aria-label="Filter honours by result" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              filter === f.id ? "border-ink bg-ink text-canvas" : "border-line text-subtle hover:border-ink hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-16" aria-live="polite">
        <AnimatePresence initial={false} mode="popLayout">
          {eras.map((era) => (
            <motion.div
              key={era.id}
              layout="position"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            >
              <h3 id={era.id} className="display flex items-baseline gap-4 text-[clamp(2rem,4vw,3.25rem)]">
                {era.title}
              </h3>
              <div className="history-table-wrap mt-5 overflow-x-auto" role="region" aria-label={`Honours: ${era.title}`} tabIndex={0}>
                <table className="data-table min-w-[36rem]">
                  <thead>
                    <tr>
                      <th scope="col" className="w-28">Season</th>
                      <th scope="col">Team</th>
                      <th scope="col">Competition</th>
                      <th scope="col" className="w-44">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {era.rows.map((r, i) => (
                      <tr key={`${r.season}-${r.team}-${r.competition}-${i}`}>
                        <th scope="row">{r.season}</th>
                        <td>{r.team}</td>
                        <td>{r.competition}</td>
                        <td>
                          <ResultBadge result={r.result} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
