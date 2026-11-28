/**
 * Club history, copied verbatim from the original history.html. Spelling and inconsistencies
 * (e.g. "King George" vs "King George’s", "Holden Solicitors Gibson Cup" vs "Holden Solicitors
 * Cup") are intentional: this is the historical record "as it was written down".
 */

export const nameEvolution = [
  "Overton FC",
  "Overton + Middleton FC",
  "TIC Dynamos of O+M",
  "TIC Dynamos of M+O",
  "Middleton & Overton Sports FC",
];

export const restarted = { season: "2006/07", by: "B Doyle & K Riley" };

export const groundHistory: { season: string; notes: string }[] = [
  { season: "2006/07", notes: "Heysham High / King George’s — Overton FC (1 team)" },
  { season: "2007/08", notes: "Heysham High / King George — Overton FC (2 teams)" },
  { season: "2008/09", notes: "Heysham High / King George’s — Overton FC (2 teams)" },
  {
    season: "2009/10",
    notes: "Pitch unavailable (Overton — Lancaster Road pitch unfit); moved temporarily to Middleton",
  },
  { season: "2010/11", notes: "Middleton & Overton FC — 2 teams" },
  { season: "2011/12", notes: "Expansion across Middleton & King George (Lancaster) — TIC Dynamos (3 teams)" },
  { season: "2012/13", notes: "Continued expansion — 3 teams" },
  { season: "2013/14", notes: "Middleton & King George — TIC Dynamos — 3 teams" },
  { season: "2014/15", notes: "Played out of Middleton — TIC Dynamos — 2 teams" },
  { season: "2015/16", notes: "Same setup — 2 teams" },
  { season: "2016/17", notes: "Same setup — 2 teams" },
  { season: "2017/18", notes: "Attempted move to Salt Ayre (did not proceed immediately)" },
  { season: "2018/19", notes: "Folded 1st team; restarted with 2 teams" },
  { season: "2019/20", notes: "Middleton & Overton Sports FC — 1 team" },
  { season: "2020/21", notes: "Middleton & Overton Sports FC — 2 teams" },
  { season: "2021/22", notes: "Middleton & Overton Sports FC — 2 teams" },
  { season: "2022/23", notes: "M&O Sports FC" },
  { season: "2023/24", notes: "M&O Sports FC" },
  { season: "2024/25", notes: "M&O Sports FC" },
  { season: "2025/26", notes: "M&O Sports FC" },
];

export const teamNumbers: { season: string; teams: number }[] = [
  { season: "2006/07", teams: 62 },
  { season: "2007/08", teams: 64 },
  { season: "2008/09", teams: 64 },
  { season: "2009/10", teams: 64 },
  { season: "2010/11", teams: 65 },
  { season: "2011/12", teams: 63 },
  { season: "2012/13", teams: 59 },
  { season: "2013/14", teams: 58 },
  { season: "2014/15", teams: 57 },
  { season: "2015/16", teams: 54 },
  { season: "2016/17", teams: 50 },
  { season: "2017/18", teams: 46 },
  { season: "2018/19", teams: 42 },
  { season: "2019/20", teams: 37 },
  { season: "2020/21", teams: 32 },
  { season: "2021/22", teams: 24 },
  { season: "2022/23", teams: 16 },
  { season: "2023/24", teams: 13 },
];

export type Honour = { season: string; team: string; competition: string; result: string };
export type Era = { id: string; title: string; rows: Honour[] };

export const honours: Era[] = [
  {
    id: "era-1970s",
    title: "1970s & 1980s",
    rows: [
      { season: "1971/72", team: "Middleton & District", competition: "North Lancs Div 4", result: "Winners" },
      { season: "1975/76", team: "Middleton & District", competition: "North Lancs Div 3", result: "Winners" },
      { season: "1976/77", team: "Middleton & District", competition: "North Lancs Div 2", result: "Winners" },
      { season: "1976/77", team: "Middleton & District Res", competition: "North Lancs Div 3", result: "Winners" },
      { season: "1978/79", team: "Middleton", competition: "Senior Cup", result: "Winners" },
      { season: "1978/79", team: "Middleton", competition: "Premier Division Cup", result: "Winners" },
      { season: "1978/79", team: "Middleton", competition: "North Lancs Prem", result: "Winners" },
      { season: "1979/80", team: "Middleton", competition: "North Lancs Prem", result: "Winners" },
      { season: "1979/80", team: "Middleton", competition: "Premier Division Cup", result: "Winners" },
    ],
  },
  {
    id: "era-1980s",
    title: "1980s",
    rows: [
      { season: "1981/82", team: "Middleton", competition: "West Lancs Div 2", result: "4th" },
      { season: "1982/83", team: "Middleton", competition: "West Lancs Div 2", result: "2nd (promoted)" },
      { season: "1983/84", team: "Middleton", competition: "West Lancs Div 1", result: "9th" },
      { season: "1983/84", team: "Middleton Res", competition: "North Lancs Div 1", result: "Winners" },
      { season: "1984/85", team: "Middleton", competition: "West Lancs Div 1", result: "14th" },
      { season: "1984/85", team: "Overton Nomads", competition: "North Lancs Div 2", result: "Winners" },
      { season: "1984/85", team: "Overton Nomads", competition: "Division 2 Cup", result: "Winners" },
      { season: "1985/86", team: "Middleton", competition: "West Lancs Div 1", result: "17th" },
      { season: "1985/86", team: "Overton Nomads", competition: "North Lancs Div 1", result: "Winners" },
      { season: "1988/89", team: "Middleton", competition: "North Lancs Div 3", result: "Winners" },
    ],
  },
  {
    id: "era-1990s",
    title: "1990s",
    rows: [
      { season: "1994/95", team: "Middleton FC", competition: "Cunningham Challenge Cup", result: "Winners" },
      { season: "1995/96", team: "Middleton FC", competition: "North Lancs Div 3", result: "Winners" },
      { season: "1996/97", team: "Middleton FC", competition: "Division 2 Cup", result: "Winners" },
      { season: "1996/97", team: "Middleton FC Res", competition: "Cunningham Challenge Cup", result: "Winners" },
    ],
  },
  {
    id: "era-2000s",
    title: "2000s & 2010s",
    rows: [
      { season: "2006/07", team: "Overton FC", competition: "North Lancs Div 4", result: "4th (promoted)" },
      { season: "2007/08", team: "Overton FC", competition: "North Lancs Div 3", result: "3rd (promoted)" },
      { season: "2008/09", team: "Overton FC", competition: "North Lancs Div 2", result: "3rd (promoted)" },
    ],
  },
  {
    id: "era-tic",
    title: "TIC Dynamos era",
    rows: [
      { season: "2011/12", team: "TIC Dynamos", competition: "North Lancs Div 1", result: "Winners" },
      { season: "2011/12", team: "TIC Dynamos", competition: "Holden Solicitors Gibson Cup", result: "Winners" },
      { season: "2011/12", team: "TIC Dynamos", competition: "North Lancs Div 2", result: "2nd (promoted)" },
      { season: "2011/12", team: "TIC Dynamos Res", competition: "Whiteside Challenge Cup", result: "Runner-up" },
      { season: "2012/13", team: "TIC Dynamos", competition: "North Lancs Prem", result: "Winners" },
      { season: "2012/13", team: "TIC Dynamos ‘A’", competition: "Cunningham Challenge Cup", result: "Winners" },
    ],
  },
  {
    id: "era-recent",
    title: "Recent years",
    rows: [
      { season: "2016/17", team: "TIC Dynamos", competition: "North Lancs Div 1", result: "2nd (promoted)" },
      { season: "2016/17", team: "TIC Dynamos", competition: "Holden Solicitors Cup", result: "Runner-up" },
      { season: "2019/20", team: "Middleton & Overton Sports FC", competition: "North Lancs Div 2", result: "4th (promoted)" },
      { season: "2021/22", team: "Middleton & Overton Sports FC", competition: "North Lancs Div 1", result: "Runner-up" },
    ],
  },
];
