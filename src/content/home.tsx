import Link from "next/link";
import type { ReactNode } from "react";
import { Ext } from "@/components/Btn";
import { site } from "@/site";

/** "Club questions" — verbatim from the original home page. */
export const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Where does Middleton & Overton Sports FC play?",
    a: (
      <>
        Home matches are at Middleton Park, Middleton Rd, Middleton, Morecambe, LA3 3LG. There is a map and directions
        on this page under <Link href="/#contact">Contact</Link>.
      </>
    ),
  },
  {
    q: "What league does Middleton & Overton Sports FC play in?",
    a: (
      <>
        The first team competes in the First Division of the{" "}
        <Ext href={site.links.league}>Mid Lancashire Football League</Ext>. Live standings, fixtures and results are on
        our <Link href="/#league">league section</Link> and on <Ext href={site.links.fullTime}>The FA Full-Time</Ext>.
      </>
    ),
  },
  {
    q: "Where is Middleton Park?",
    a: (
      <>
        Middleton Park is in Middleton, on the south side of Morecambe, with Overton and Heysham nearby. The postcode is
        LA3 3LG. <Ext href={site.ground.mapsUrl}>Open the ground in Google Maps</Ext>.
      </>
    ),
  },
  {
    q: "How can I contact Middleton & Overton Sports FC?",
    a: (
      <>
        Use the <Link href="/#contact">contact form</Link> on this page, or message the club on{" "}
        <Ext href={site.links.facebook}>Facebook</Ext> or <Ext href={site.links.instagram}>Instagram</Ext>.
      </>
    ),
  },
  {
    q: "How can I sponsor Middleton & Overton Sports FC?",
    a: (
      <>
        Pitchside boards, matchday, online and player sponsorship, plus donations, are listed on our{" "}
        <Link href="/sponsor.html">sponsor page</Link>. You can also <Link href="/#contact">contact the club</Link> to
        talk through a package.
      </>
    ),
  },
  {
    q: "How can I get involved with the club?",
    a: (
      <>
        We are a community grassroots club. If you would like to play, help, or support adult football in Middleton
        and Morecambe, <Link href="/#contact">get in touch</Link> or read{" "}
        <Link href="/about.html">more about the club</Link>.
      </>
    ),
  },
  {
    q: "When does Middleton & Overton Sports FC play?",
    a: (
      <>
        Kick-off times and opponents change through the season. Use the <Link href="/#league">fixtures widget</Link> or
        the <Ext href={site.links.fullTime}>official FA Full-Time division page</Ext> for the next match. We do not
        publish a separate fixture list on this site.
      </>
    ),
  },
];

const base = "https://middletonandovertonsportsfc.com";

/** The original home page structured data, unchanged. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["SportsTeam", "SportsOrganization"],
      "@id": `${base}/#club`,
      name: "Middleton & Overton Sports FC",
      alternateName: ["Middleton and Overton Sports FC", "Middleton & Overton FC", "M&O Sports FC"],
      url: `${base}/`,
      logo: `${base}/images/middleton-overton-sports-fc-crest.png`,
      image: `${base}/images/og-middleton-overton-sports-fc.jpg`,
      sport: "Football",
      foundingDate: "2004",
      memberOf: { "@type": "SportsOrganization", name: "Mid Lancashire Football League", url: "https://midlancsfl.com/" },
      location: {
        "@type": "Place",
        "@id": `${base}/#ground`,
        name: "Middleton Park",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Middleton Rd",
          addressLocality: "Middleton",
          addressRegion: "Lancashire",
          postalCode: "LA3 3LG",
          addressCountry: "GB",
        },
        geo: { "@type": "GeoCoordinates", latitude: 54.0221094, longitude: -2.8745536 },
      },
      sameAs: [
        "https://www.facebook.com/MiddletonOvertonSportsFC/",
        "https://www.instagram.com/middletonandovertonsports/",
        "https://midlancsfl.com/club/middleton-overton-sports/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${base}/#website`,
      name: "Middleton & Overton Sports FC",
      url: `${base}/`,
      inLanguage: "en-GB",
      publisher: { "@id": `${base}/#club` },
    },
    {
      "@type": "WebPage",
      "@id": `${base}/#webpage`,
      url: `${base}/`,
      name: "Middleton & Overton Sports FC | Morecambe Football Club",
      description:
        "Middleton & Overton Sports FC — grassroots football in Middleton, Morecambe. League table, fixtures and results from Middleton Park, LA3 3LG.",
      isPartOf: { "@id": `${base}/#website` },
      about: { "@id": `${base}/#club` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${base}/images/og-middleton-overton-sports-fc.jpg` },
    },
    {
      "@type": "FAQPage",
      "@id": `${base}/#faq`,
      mainEntity: [
        ["Where does Middleton & Overton Sports FC play?", "Home matches are at Middleton Park, Middleton Rd, Middleton, Morecambe, LA3 3LG."],
        [
          "What league does Middleton & Overton Sports FC play in?",
          "The first team competes in the First Division of the Mid Lancashire Football League. Live standings, fixtures and results are published via The FA Full-Time.",
        ],
        [
          "Where is Middleton Park?",
          "Middleton Park is in Middleton, on the south side of Morecambe, with Overton and Heysham nearby. The postcode is LA3 3LG.",
        ],
        [
          "How can I contact Middleton & Overton Sports FC?",
          "Use the contact form on the club website, or message Middleton & Overton Sports FC on Facebook or Instagram.",
        ],
        [
          "How can I sponsor Middleton & Overton Sports FC?",
          "Pitchside boards, matchday, online and player sponsorship, plus donations, are listed on the club sponsor page.",
        ],
        [
          "How can I get involved with the club?",
          "Middleton & Overton Sports FC is a community grassroots club. Contact the club if you would like to play, help or support adult football in Middleton and Morecambe.",
        ],
        [
          "When does Middleton & Overton Sports FC play?",
          "Kick-off times and opponents change through the season. Check the fixtures widget on the club website or the official FA Full-Time division page for the next match.",
        ],
      ].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
};
