/**
 * Squad data for the Players page. The players themselves live in squad.json, which the club edits
 * in Pages CMS (see .pages.yml). This file only reads and checks it.
 *
 * Origin: the club's handwritten "Middleton & Overton 2026/2027 Positional Guide" (names spelled as
 * registered on The FA Full-Time), placed in the group of the first position written unless the
 * club asked otherwise. Sponsors only as confirmed by the club.
 */
import squad from "./squad.json";
import playerStats from "./player-stats.json";

export type Group = "management" | "goalkeepers" | "defenders" | "midfielders" | "attackers";

export type Player = {
  first: string;
  last: string;
  positions: string;
  group: Group;
  sponsors: string[];
  /** Path of an uploaded photo (e.g. /images/players/mikey-nye.jpg), or empty. */
  photo: string;
  /** Name as registered on The FA Full-Time ("Last, First") when it differs from first/last. */
  fullTimeName: string;
};

export const groups: { id: Group; label: string; short: string }[] = [
  { id: "management", label: "Management", short: "STAFF" },
  { id: "goalkeepers", label: "Goalkeepers", short: "GK" },
  { id: "defenders", label: "Defenders", short: "DEF" },
  { id: "midfielders", label: "Midfielders", short: "MID" },
  { id: "attackers", label: "Attackers", short: "ATT" },
];

const groupIds = new Set<string>(groups.map((g) => g.id));
const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");

type RawPlayer = Partial<Record<keyof Player, unknown>>;

/**
 * Checked at build time. Blank rows are skipped; an unknown group fails the build so a bad edit can
 * never reach the live site (Vercel keeps serving the previous version).
 */
export const players: Player[] = (squad.players as RawPlayer[])
  .filter((p) => clean(p.first) && clean(p.last))
  .map((p) => {
    const group = clean(p.group);
    if (!groupIds.has(group)) {
      throw new Error(`squad.json: ${clean(p.first)} ${clean(p.last)} has an unknown group "${group}"`);
    }
    return {
      first: clean(p.first),
      last: clean(p.last),
      positions: clean(p.positions),
      group: group as Group,
      sponsors: (Array.isArray(p.sponsors) ? p.sponsors : []).map(clean).filter(Boolean),
      photo: clean(p.photo),
      fullTimeName: clean(p.fullTimeName),
    };
  });

/** Staff (management) aren't players: no Full-Time stats strip, not in the player count. */
export const isStaff = (p: Player) => p.group === "management";

export const squadSeason =clean(squad.season) || "2026/27";

export const sponsorsOf = (p: Player) => p.sponsors;

export type PlayerStats = { apps: number; goals: number; assists: number; potm: number };

/** This player's Full-Time season totals, or undefined if Full-Time has no record for them. */
export function statsOf(p: Player): PlayerStats | undefined {
  const key = (p.fullTimeName || `${p.last}, ${p.first}`).toLowerCase().replace(/\s+/g, " ");
  return (playerStats.players as Record<string, PlayerStats>)[key];
}

export const statsUpdated = playerStats.updated;

/** Live player season totals on The FA Full-Time. */
export const playerStatsUrl =
  "https://fulltime.thefa.com/displayTeam.html?divisionseason=109305413&teamID=222580835#tab-2";
