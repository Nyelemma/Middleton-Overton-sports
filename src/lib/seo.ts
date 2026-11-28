import type { Metadata } from "next";
import { site } from "@/site";

const ogImage = {
  url: `${site.url}/images/og-middleton-overton-sports-fc.jpg`,
  width: 1200,
  height: 630,
  alt: "Middleton & Overton Sports FC crest — grassroots football in Morecambe",
};

type PageSeo = {
  title: string;
  description: string;
  /** Canonical path exactly as on the original site, e.g. "/" or "/about.html". */
  path: string;
  ogTitle?: string;
  ogDescription: string;
  twitterDescription: string;
};

/** Reproduces the original page's <head> tags (title, description, canonical, OG, Twitter). */
export function pageMetadata(p: PageSeo): Metadata {
  const url = p.path === "/" ? `${site.url}/` : `${site.url}${p.path}`;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_GB",
      title: p.ogTitle ?? p.title,
      description: p.ogDescription,
      url,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: p.ogTitle ?? p.title,
      description: p.twitterDescription,
      images: [ogImage.url],
    },
  };
}
