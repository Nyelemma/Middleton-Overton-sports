"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/site";

/*
 * The FA Full-Time "cs1" embed. Same codes and same fallback markup as the original site.
 *
 * How the FA script works: cs1.js reads the global `lrcode` when it executes and injects
 * `js/cs1.html?cs=<lrcode>`, which fills `#lrep<lrcode>`. The original page relied on three
 * inline `var lrcode = …` + <script src> pairs running in document order; here the same thing
 * happens through a queue so each widget gets its own code.
 *
 * Data is never copied or edited: after injection only presentation changes (inline styles
 * stripped so the site's styles apply, row classes added, club rows highlighted).
 */

declare global {
  interface Window {
    lrcode?: string;
  }
}

const SCRIPT = "https://fulltime.thefa.com/client/api/cs1.js";
let queue: Promise<void> = Promise.resolve();

function loadWidget(code: string) {
  queue = queue.then(
    () =>
      new Promise<void>((resolve) => {
        window.lrcode = code;
        const s = document.createElement("script");
        s.src = SCRIPT;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.body.appendChild(s);
      }),
  );
  return queue;
}

/** A results row that starts a match: "Sat 28 Nov 2026 14:00" (not Full-Time's "League" footer). */
const MATCH_DATE = /^\s*(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b.*\d{4}/i;

/**
 * Keep only the `maxResults` most recent results. Full-Time lists results newest first, so the
 * newest are the FIRST date+match blocks; older ones are removed. (The original site's version
 * removed the first blocks instead, which hid the newest results once there were more than 10.)
 */
function trimToLastResults(root: HTMLElement, maxResults: number) {
  const table = root.querySelector("table");
  if (!table) return;
  const trs = Array.from(table.rows);
  const blocks: HTMLTableRowElement[][] = [];
  for (let i = 0; i < trs.length - 1; i++) {
    const cell = trs[i].querySelector('td[colspan="7"]');
    if (cell && MATCH_DATE.test(cell.textContent ?? "")) {
      blocks.push([trs[i], trs[i + 1]]);
      i++;
    }
  }
  for (const [dateRow, matchRow] of blocks.slice(maxResults)) {
    dateRow.remove();
    matchRow.remove();
  }
}

const CLUB = /Middleton\s*&\s*Overton/i;
const NUMERIC = /^[-+]?\d+\*?$/;

function normalise(root: HTMLElement, kind: string) {
  root.querySelectorAll<HTMLElement>("[style]").forEach((el) => el.removeAttribute("style"));
  root.querySelectorAll("table").forEach((t) => {
    ["border", "cellspacing", "cellpadding", "width"].forEach((a) => t.removeAttribute(a));
  });
  root.querySelectorAll("[align]").forEach((el) => el.removeAttribute("align"));
  root.querySelectorAll("a[target='_top']").forEach((a) => {
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });

  const outer = root.querySelector("table");
  if (!outer) return;
  const rows = Array.from(outer.rows);
  rows.forEach((tr, index) => {
    const cells = Array.from(tr.cells);
    const text = tr.textContent?.replace(/\s+/g, " ").trim() ?? "";
    tr.className = "";
    if (tr.querySelector("img, table")) {
      tr.classList.add("ft-foot");
      return;
    }
    if (cells.length === 1 && cells[0].hasAttribute("colspan")) {
      tr.classList.add(/^\*/.test(text) ? "ft-foot" : "ft-date");
      return;
    }
    if (kind === "table" && index === 0) {
      tr.classList.add("ft-head");
      cells.forEach((c) => c.classList.add("ft-num"));
      return;
    }
    tr.classList.add("ft-row");
    // Standings: highlight the club's row. Fixtures/results all involve the club, so only its
    // name is emphasised there.
    if (kind === "table" && CLUB.test(text)) tr.classList.add("ft-club");
    cells.forEach((c, ci) => {
      const v = c.textContent?.replace(/\s+/g, " ").trim() ?? "";
      if (kind === "table") {
        if (ci === 1) c.classList.add("ft-team");
        else if (NUMERIC.test(v) || v === "") c.classList.add("ft-num");
        if (ci === cells.length - 2) c.classList.add("ft-pts");
      } else {
        if (ci === 0) c.classList.add("ft-comp");
        else if (ci === cells.length - 1 && cells.length > 3) c.classList.add("ft-venue");
        else if (NUMERIC.test(v) || v === "-" || v === "v") c.classList.add("ft-score");
        else if (ci === 1) c.classList.add("ft-home");
        else c.classList.add("ft-away");
        if (CLUB.test(v)) c.classList.add("ft-club-name");
      }
    });
  });
}

/** The original embed's placeholder markup (shown until Full-Time fills the host). */
const fallbackHtml = `Data loading.... <a href="${site.links.fullTime}" target="_blank" rel="noopener noreferrer">click here for First</a><br /><br /><a href="${site.links.fullTimeHome}" target="_blank" rel="noopener noreferrer">FULL-TIME Home</a>`;

export function FullTimeWidget({
  code,
  kind,
  maxResults,
}: {
  code: string;
  kind: "table" | "fixtures" | "results";
  maxResults?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  // "idle" on the server / without JS, so the original fallback links stay visible.
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  // Fallback markup set once; React never re-renders the host's children afterwards.
  const [initial] = useState(() => ({ __html: fallbackHtml }));

  useEffect(() => {
    const root = host.current;
    if (!root) return;
    setStatus((s) => (s === "idle" ? "loading" : s));
    let busy = false;
    const process = () => {
      if (busy || !root.querySelector("table")) return;
      busy = true;
      if (maxResults) trimToLastResults(root, maxResults);
      normalise(root, kind);
      setStatus("ready");
      busy = false;
    };
    const mo = new MutationObserver(process);
    mo.observe(root, { childList: true, subtree: true });

    let started = false;
    let startedAt = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((e) => e.isIntersecting)) return;
        started = true;
        startedAt = performance.now();
        io.disconnect();
        loadWidget(code).then(process);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(root);

    // Error state only once loading has actually been attempted for a while.
    const timeout = window.setInterval(() => {
      if (started && !root.querySelector("table") && performance.now() - startedAt > 15000) {
        setStatus("error");
        window.clearInterval(timeout);
      }
    }, 2000);
    return () => {
      mo.disconnect();
      io.disconnect();
      window.clearInterval(timeout);
    };
  }, [code, kind, maxResults]);

  return (
    <div className="relative">
      {status === "loading" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 space-y-3 pt-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-7 animate-pulse rounded-sm bg-ink/[0.06]" style={{ animationDelay: `${i * 80}ms` }} />
          ))}
        </div>
      )}
      <div className="ft-scroll" data-lenis-prevent-horizontal>
        <div
          id={`lrep${code}`}
          ref={host}
          className={`ft-host transition-opacity duration-700 ${status === "loading" ? "opacity-0" : "opacity-100"}`}
          aria-live="polite"
          dangerouslySetInnerHTML={initial}
        />
      </div>
      {status === "error" && (
        <p className="mt-4 text-sm text-subtle">
          The live data from The FA Full-Time didn’t load.{" "}
          <a className="link" href={site.links.fullTime} target="_blank" rel="noopener noreferrer">
            View it on Full-Time ↗
          </a>
        </p>
      )}
    </div>
  );
}
