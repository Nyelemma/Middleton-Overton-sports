import type { Metadata } from "next";
import Link from "next/link";
import { Crest } from "@/components/Crest";
import { PitchLines } from "@/components/icons";
import { site } from "@/site";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Middleton & Overton Sports FC" },
  description:
    "That page is not on the Middleton & Overton Sports FC website. Return home for fixtures, about the club, history and contact details.",
  robots: { index: false, follow: true },
};

const links = [
  { label: "Home", href: "/" },
  { label: "About the club", href: "/about.html" },
  { label: "Club history", href: "/history.html" },
  { label: "Sponsor us", href: "/sponsor.html" },
  { label: "Club shop", href: site.links.shop, external: true },
  { label: "League, fixtures & results", href: "/#league" },
  { label: "Contact", href: "/#contact" },
];

export default function NotFound() {
  return (
    <main id="main" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-[var(--header-h)]">
      <div aria-hidden className="ambient-glow -z-10" />
      <PitchLines className="pitch-lines -z-10 h-full w-full" />
      <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow text-sky-bright">Error 404</p>
          <h1 className="display mt-5 text-[clamp(3.5rem,12vw,10rem)]">Page not found</h1>
          <p className="mt-8 max-w-xl text-lg text-subtle">
            That address is not on the Middleton &amp; Overton Sports FC website. Try one of these pages instead.
          </p>
          <ul className="mt-10 flex flex-wrap gap-2">
            {links.map((l) => (
              <li key={l.href}>
                {l.external ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-line px-4 py-2 text-sm transition hover:border-ink hover:bg-ink hover:text-canvas">
                    {l.label} ↗
                  </a>
                ) : (
                  <Link href={l.href} className="inline-block rounded-full border border-line px-4 py-2 text-sm transition hover:border-ink hover:bg-ink hover:text-canvas">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden justify-end lg:col-span-4 lg:flex">
          <Crest size={360} alt="" className="w-full max-w-[22rem] opacity-90" />
        </div>
      </div>
    </main>
  );
}
