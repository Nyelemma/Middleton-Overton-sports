/**
 * Single source of truth for club-wide details, links and copy.
 *
 * EVERYTHING here is copied verbatim from the original middletonandovertonsportsfc.com
 * (GitHub Pages, commit cc38970). Do not reword, correct or "improve" club information here:
 * the club owns the facts. Change them only when the club asks.
 */
export const site = {
  name: "Middleton & Overton Sports FC",
  shortName: "M&O Sports FC",
  tagline: "Grassroots football in Morecambe",
  url: "https://middletonandovertonsportsfc.com",

  /**
   * Club inbox for the contact form. Empty on the original site ("not configured yet"),
   * so the form shows a hint instead of opening an email. Set it to switch the form on.
   */
  contactEmail: "",

  ground: {
    name: "Middleton Park",
    street: "Middleton Rd",
    locality: "Middleton, Morecambe",
    postcode: "LA3 3LG",
    oneLine: "Middleton Park, Middleton Rd, Middleton, Morecambe LA3 3LG",
    mapsUrl: "https://maps.app.goo.gl/3gbqwsfaDoRmBNLVA",
    embedUrl: "https://www.google.com/maps?q=54.0221094,-2.8745536&z=17&hl=en&output=embed",
    lat: 54.0221094,
    lng: -2.8745536,
  },

  links: {
    facebook: "https://www.facebook.com/MiddletonOvertonSportsFC/",
    instagram: "https://www.instagram.com/middletonandovertonsports/",
    instagramHandle: "@middletonandovertonsports",
    shop: "https://middletonoverton.deco-football.com/",
    league: "https://midlancsfl.com/",
    leagueClubPage: "https://midlancsfl.com/club/middleton-overton-sports/",
    fullTime: "https://fulltime.thefa.com/index.html?divisionseason=109305413",
    fullTimeHome: "https://www.thefa.com/FULL-TIME",
  },

  /** Primary navigation, same items and order as the original header. */
  nav: [
    { label: "About", href: "/about.html" },
    { label: "History", href: "/history.html" },
    { label: "Players", href: "/players.html" },
    { label: "Sponsors", href: "/#sponsors" },
    { label: "League, fixtures & results", short: "League", href: "/#league" },
    { label: "Photos", href: "/#instagram" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

/** FA Full-Time widget codes (from the original embed snippets). */
export const fullTimeWidgets = [
  { code: "956712232", title: "The FA Full-Time — division table", kind: "table" },
  { code: "134141436", title: "The FA Full-Time — fixtures", kind: "fixtures" },
  { code: "431989288", title: "The FA Full-Time — results", kind: "results", maxResults: 10 },
] as const;

export type Sponsor = {
  name: string;
  href: string;
  alt: string;
  logo?: { src: string; width: number; height: number };
};

/** Current sponsors, in the original order. */
export const sponsors: Sponsor[] = [
  {
    name: "Thermo Fisher Scientific",
    href: "https://www.thermofisher.com/",
    alt: "Thermo Fisher Scientific, sponsor of Middleton & Overton Sports FC",
    logo: { src: "/images/sponsors/thermo-fisher-scientific.svg", width: 200, height: 48 },
  },
  {
    name: "Glanua",
    href: "https://glanua.com/",
    alt: "Glanua, sponsor of Middleton & Overton Sports FC",
    logo: { src: "/images/sponsors/glanua.svg", width: 200, height: 56 },
  },
  {
    name: "Shorefields Supplies",
    href: "https://www.shorefieldssupplies.co.uk/",
    alt: "Shorefields Supplies, sponsor of Middleton & Overton Sports FC",
    logo: { src: "/images/sponsors/shorefields-supplies.png", width: 182, height: 80 },
  },
  {
    name: "The Ship Hotel, Overton",
    href: "https://www.facebook.com/TheShipHotelOverton",
    alt: "The Ship Hotel, Overton, Morecambe — club sponsor",
    logo: { src: "/images/sponsors/the-ship-hotel-overton-morecambe.png", width: 320, height: 200 },
  },
  // MN Coaching has no logo file on the original site: it is set as a typographic lockup.
  { name: "MN Coaching", href: "https://mncoaching.co.uk/", alt: "MN Coaching" },
];

/** Sponsor page payment options (SumUp), in the original order. */
export const sponsorOptions = [
  { label: "Pitchside sponsor board", href: "https://pay.sumup.com/b2c/QF1G9NMZ" },
  { label: "Matchday sponsorship", href: "https://pay.sumup.com/b2c/QSX5EF1A" },
  { label: "Online sponsorship", href: "https://pay.sumup.com/b2c/QLGO3SAZ" },
  { label: "Player sponsorship", href: "https://pay.sumup.com/b2c/Q40QVEJB" },
  { label: "Donate to the club", href: "https://pay.sumup.com/b2c/QAZI416J" },
] as const;
