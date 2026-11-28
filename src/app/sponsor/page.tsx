import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FadeIn } from "@/components/FadeIn";
import { Btn } from "@/components/Btn";
import { JsonLd, pageGraph } from "@/components/JsonLd";
import { ArrowUpRight } from "@/components/icons";
import { pageMetadata } from "@/lib/seo";
import { sponsorOptions } from "@/site";

const title = "Sponsors | Middleton & Overton Sports FC";
const description =
  "Sponsor Middleton & Overton Sports FC and support grassroots football in Morecambe. Pitchside boards, matchday, online and player sponsorship, plus donations.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/sponsor.html",
  ogDescription:
    "Support grassroots football in Morecambe. Pitchside, matchday, online and player sponsorship for Middleton & Overton Sports FC.",
  twitterDescription: "Support grassroots football in Morecambe with pitchside, matchday, online or player sponsorship.",
});

export default function SponsorPage() {
  return (
    <main id="main">
      <PageHero crumb="Sponsors" eyebrow="Back the club" title="Sponsor Middleton & Overton Sports FC" titleId="sponsor-page-title">
        <p className="serif mt-10 max-w-3xl text-[clamp(1.5rem,2.8vw,2.3rem)] italic leading-snug text-ink/90">
          Supporting the club puts your name in front of players, families and supporters at Middleton Park and helps
          fund kit, facilities and matchdays for grassroots football in Morecambe.
        </p>
      </PageHero>

      <section className="tk-invert section-y" aria-labelledby="sponsor-options-title">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="sponsor-options-title" className="display text-[clamp(2.6rem,5vw,4.5rem)]">
                Pay securely online
              </h2>
            </div>
            <FadeIn className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg">
                Choose an option below to pay securely online. You will be taken to our payment partner to complete your
                purchase or donation.
              </p>
              <p role="note" className="mt-6 border-l-2 border-accent pl-4 font-semibold">
                Please add a note so we can contact you regarding your requirements if applicable.
              </p>
            </FadeIn>
          </div>

          <FadeIn as="ul" stagger={0.06} className="mt-14 border-t border-ink">
            {sponsorOptions.map((o, i) => (
              <li key={o.href} className="border-b border-line">
                <a
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center gap-5 overflow-hidden py-6 md:gap-10 md:py-8"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-claret transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                  />
                  <span className="eyebrow tabular relative w-8 text-subtle transition-colors group-hover:text-white/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display relative flex-1 text-[clamp(1.9rem,4.6vw,4rem)] transition-[color,transform] duration-500 group-hover:translate-x-2 group-hover:text-white">
                    {o.label}
                  </span>
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-current transition-colors group-hover:border-white group-hover:bg-white group-hover:text-claret md:size-16">
                    <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45 md:size-6" />
                  </span>
                  <span className="sr-only">(opens payment page in a new tab)</span>
                </a>
              </li>
            ))}
          </FadeIn>

          <FadeIn className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Btn href="/#contact" variant="primary">
                Become a Middleton &amp; Overton Sports FC Sponsor
              </Btn>
            </div>
            <p className="prose-club text-subtle lg:col-span-6">
              Thank you for supporting Middleton &amp; Overton Sports FC. See our current commercial partners on the{" "}
              <Link href="/#sponsors">sponsors</Link> section of the home page, or{" "}
              <Link href="/#contact">contact the club</Link> if you would like to discuss a package before paying.
            </p>
          </FadeIn>
        </div>
      </section>

      <JsonLd data={pageGraph({ path: "/sponsor.html", name: title, description, crumb: "Sponsors" })} />
    </main>
  );
}
