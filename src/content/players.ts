/**
 * 2026/27 first-team squad, from the club's handwritten "Middleton & Overton 2026/2027 Positional
 * Guide". Names are spelled as registered on The FA Full-Time where the handwriting was unclear
 * (e.g. Tom Howis, James Pye, Josh Stachurski).
 *
 * Each player appears in ONE group: the first position written for them in the guide. `positions`
 * keeps everything that was written, so no information is lost.
 *
 * Sponsors come only from player sponsors confirmed in the club's social media work (sponsor posts
 * and the 12 Days of ChristMOS graphics). Leave `sponsor` undefined when none is confirmed.
 */
import playerStats from "./player-stats.json";

export type Group ="goalkeepers" | "defenders" | "midfielders" | "attackers";

export type Player = {
  first: string;
  last: string;
  positions: string;
  group: Group;
  /** One sponsor, or several when a player has more than one. */
  sponsor?: string | string[];
  /** Name as registered on The FA Full-Time ("Last, First") when it differs from first/last. */
  ft?: string;
};

export const sponsorsOf = (p: Player) => (p.sponsor ? ([] as string[]).concat(p.sponsor) : []);

export type PlayerStats = { apps: number; goals: number; assists: number; potm: number };

/** This player's Full-Time season totals, or undefined if Full-Time has no record for them. */
export function statsOf(p: Player): PlayerStats | undefined {
  const key = (p.ft ?? `${p.last}, ${p.first}`).toLowerCase();
  return (playerStats.players as Record<string, PlayerStats>)[key];
}

export const statsUpdated = playerStats.updated;

export const groups: { id: Group; label: string; short: string }[] = [
  { id: "goalkeepers", label: "Goalkeepers", short: "GK" },
  { id: "defenders", label: "Defenders", short: "DEF" },
  { id: "midfielders", label: "Midfielders", short: "MID" },
  { id: "attackers", label: "Attackers", short: "ATT" },
];

export const squadSeason = "2026/27";

/** Live player season totals (appearances, goals, assists, cards) on The FA Full-Time. */
export const playerStatsUrl =
  "https://fulltime.thefa.com/displayTeam.html?divisionseason=109305413&teamID=222580835#tab-2";

export const players: Player[] = [
  // Goalkeepers
  { first: "Niall", last: "Beresford", positions: "Goalkeeper", group: "goalkeepers", sponsor: "MN Coaching" },

  // Defenders
  { first: "Mikey", last: "Nye", ft: "Nye, Michael", positions: "Right back / Right mid / Right attacking midfield", group: "defenders", sponsor: "Atkinsons Sandwich Bar" },
  { first: "Miles", last: "Davis", positions: "Full back", group: "defenders" },
  { first: "Aidan", last: "Croskery", positions: "Left back / Right back", group: "defenders" },
  { first: "Cameron", last: "Isherwood", positions: "Full back / Winger / Central midfield", group: "defenders" },
  { first: "Jack", last: "Burba", positions: "Full back / Wing", group: "defenders" },
  { first: "Jack", last: "Gardner", positions: "Right back", group: "defenders" },
  {
    first: "Jake",
    last: "Dwyer",
    positions: "Left back / Left wing",
    group: "defenders",
    sponsor: ["Captain Kirk Boxing", "Infinite Illusion Films"],
  },
  // Listed GK first in the guide; placed in defenders at the club's request.
  {
    first: "Jakub",
    last: "Rusakiewicz",
    positions: "Goalkeeper / Centre back / Central midfield",
    group: "defenders",
    sponsor: "Blueframe Digital",
  },
  { first: "James", last: "Birch", positions: "Centre back", group: "defenders" },
  { first: "Josh", last: "Stachurski", positions: "Centre back", group: "defenders" },
  {
    first: "Keian",
    last: "Coward",
    positions: "Centre back / Central midfield",
    group: "defenders",
    sponsor: "Ginger Discos",
  },
  {
    first: "Kieran",
    last: "Potts",
    positions: "Centre back / Central midfield",
    group: "defenders",
    sponsor: "Dash Dynamics",
  },
  { first: "Rhys", last: "Potts", positions: "Full back", group: "defenders" },
  { first: "Tom", last: "Howis", ft: "Howis, Thomas", positions: "Centre back / Full back", group: "defenders" },

  // Midfielders
  {
    first: "Dan",
    last: "Horton",
    ft: "Horton, Daniel",
    positions: "Holding midfield or Central midfield",
    group: "midfielders",
    sponsor: "Cakes by Alexandra",
  },
  // Listed CB first in the guide; placed in midfield at the club's request.
  {
    first: "Kellen",
    last: "Freeman",
    positions: "Centre back / Central midfield",
    group: "midfielders",
    sponsor: "Bull Beck Snack Bar",
  },
  { first: "Adam", last: "Fisher", positions: "Central midfield", group: "midfielders" },
  { first: "Alfie", last: "Townend", positions: "Central midfield", group: "midfielders" },
  { first: "Georgie", last: "Johnson", positions: "Central midfield", group: "midfielders" },
  { first: "Luke", last: "Armstrong", positions: "Central midfield", group: "midfielders" },
  { first: "Tom", last: "Egan", ft: "Egan, Thomas", positions: "Central midfield", group: "midfielders", sponsor: ["Hats by Neve", "MOS WAGs"] },
  {
    first: "Nick",
    last: "Grundy",
    positions: "Attacking midfield / Striker",
    group: "midfielders",
    sponsor: "Morecambe Gas Services",
  },

  // Attackers
  { first: "Elliott", last: "Butler", positions: "Left wing", group: "attackers" },
  { first: "James", last: "Pye", positions: "Striker / Winger", group: "attackers" },
  { first: "Josh", last: "Byrne", positions: "Striker", group: "attackers" },
  { first: "Oliwier", last: "Rusakiewicz", positions: "Winger / Striker", group: "attackers" },
  // Not in the handwritten guide: added at the club's request (names as registered on Full-Time).
  { first: "Connor", last: "Cornthwaite", positions: "Striker", group: "attackers" },
  { first: "Ciaran", last: "Kilifin", positions: "Striker", group: "attackers" },
];
