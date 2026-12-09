#!/usr/bin/env node
/**
 * Writes src/content/player-stats.json from FA Full-Time "Player Season Totals" rows.
 *
 * Full-Time blocks server-side fetching (Cloudflare), so the rows are read in a real browser
 * with FULLTIME_EXTRACT_JS (below) on the team page, saved as JSON, then passed here:
 *
 *   node scripts/update-stats.mjs <rows.json> [YYYY-MM-DD]
 *
 * rows.json = { "head": [...column titles...], "rows": [[cell, cell, ...], ...] }
 * Exits non-zero (and writes nothing) if the table looks wrong, so a broken page never
 * replaces good data.
 *
 * FULLTIME_EXTRACT_JS — run on
 * https://fulltime.thefa.com/displayTeam.html?divisionseason=109305413&teamID=222580835#tab-2
 *
 *   const t=[...document.querySelectorAll('table')].find(t=>/Player Name/.test(t.innerText)&&/Appearances/.test(t.innerText));
 *   JSON.stringify({head:[...t.querySelectorAll('thead th')].map(h=>h.innerText.trim()),
 *     rows:[...t.querySelectorAll('tbody tr')].map(tr=>[...tr.cells].map(c=>c.innerText.trim()))})
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const [, , input, dateArg] = process.argv;
if (!input) {
  console.error("Usage: node scripts/update-stats.mjs <rows.json> [YYYY-MM-DD]");
  process.exit(1);
}
const { head, rows } = JSON.parse(readFileSync(input, "utf8"));
const col = (name) => head.findIndex((h) => h.toLowerCase() === name.toLowerCase());
const idx = {
  name: col("Player Name"),
  apps: col("Appearances"),
  goals: col("Overall Goals"),
  assists: col("Assists"),
  potm: col("Player Of Match"),
};
const missing = Object.entries(idx).filter(([, i]) => i < 0).map(([k]) => k);
if (missing.length) {
  console.error("Full-Time table columns not found:", missing.join(", "), "\nHeaders:", head);
  process.exit(2);
}
if (!Array.isArray(rows) || rows.length < 5) {
  console.error(`Only ${rows?.length ?? 0} player rows: refusing to overwrite stats.`);
  process.exit(3);
}
const num = (v) => {
  const n = parseInt(String(v ?? "").trim(), 10);
  return Number.isFinite(n) ? n : 0; // blank cells on Full-Time mean 0
};
const players = {};
for (const r of rows) {
  const name = String(r[idx.name] ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!name.includes(",")) continue;
  players[name] = { apps: num(r[idx.apps]), goals: num(r[idx.goals]), assists: num(r[idx.assists]), potm: num(r[idx.potm]) };
}
const file = resolve(import.meta.dirname, "../src/content/player-stats.json");
const prev = JSON.parse(readFileSync(file, "utf8"));
const updated = dateArg ?? new Date().toISOString().slice(0, 10);
const out = { ...prev, updated, players: Object.fromEntries(Object.entries(players).sort()) };
writeFileSync(file, JSON.stringify(out, null, 2) + "\n");

const changed = Object.keys(players).filter((k) => JSON.stringify(players[k]) !== JSON.stringify(prev.players?.[k]));
console.log(`Wrote ${Object.keys(players).length} players (updated ${updated}). Changed: ${changed.length ? changed.join("; ") : "none"}`);
