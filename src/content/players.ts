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
export type Group = "goalkeepers" | "defenders" | "midfielders" | "attackers";

export type Player = {
  first: string;
  last: string;
  positions: string;
  group: Group;
  /** One sponsor, or several when a player has more than one. */
  sponsor?: string | string[];
};

export const sponsorsOf = (p: Player) => (p.sponsor ? ([] as string[]).concat(p.sponsor) : []);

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
  { first: "Niall", last: "Beresford", positions: "Goalkeeper", group: "goalkeepers" },

  // Defenders
  { first: "Mikey", last: "Nye", positions: "Right back / Right mid / Right attacking midfield", group: "defenders" },
  { first: "Miles", last: "Davis", positions: "Full back", group: "defenders" },
  { first: "Aidan", last: "Croskery", positions: "Left back / Right back", group: "defenders" },
  { first: "Cameron", last: "Isherwood", positions: "Full back / Winger / Centre midfield", group: "defenders" },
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
    positions: "Goalkeeper / Centre back / Centre mid",
    group: "defenders",
    sponsor: "Blueframe Digital",
  },
  { first: "James", last: "Birch", positions: "Centre back", group: "defenders" },
  { first: "Josh", last: "Stachurski", positions: "Centre back", group: "defenders" },
  {
    first: "Keian",
    last: "Coward",
    positions: "Centre back / Centre midfield",
    group: "defenders",
    sponsor: "Ginger Discos",
  },
  {
    first: "Kellen",
    last: "Freeman",
    positions: "Centre back / Centre midfield",
    group: "defenders",
    sponsor: "Bull Beck Snack Bar",
  },
  {
    first: "Kieran",
    last: "Potts",
    positions: "Centre back / Centre mid",
    group: "defenders",
    sponsor: "Dash Dynamics",
  },
  { first: "Rhys", last: "Potts", positions: "Full back", group: "defenders" },
  { first: "Tom", last: "Howis", positions: "Centre back / Full back", group: "defenders" },

  // Midfielders
  {
    first: "Dan",
    last: "Horton",
    positions: "Holding midfield or Centre midfield",
    group: "midfielders",
    sponsor: "Cakes by Alexandra",
  },
  { first: "Adam", last: "Fisher", positions: "Centre midfield", group: "midfielders" },
  { first: "Alfie", last: "Townend", positions: "Centre midfield", group: "midfielders" },
  { first: "Georgie", last: "Johnson", positions: "Centre midfield", group: "midfielders" },
  { first: "Luke", last: "Armstrong", positions: "Centre midfield", group: "midfielders" },
  { first: "Tom", last: "Egan", positions: "Centre mid", group: "midfielders", sponsor: "Hats by Neve" },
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
