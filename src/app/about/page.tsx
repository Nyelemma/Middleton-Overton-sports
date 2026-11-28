import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FadeIn } from "@/components/FadeIn";
import { Btn, Ext } from "@/components/Btn";
import { JsonLd, pageGraph } from "@/components/JsonLd";
import { ArrowUpRight, PinIcon } from "@/components/icons";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/site";

const title = "About Middleton & Overton Sports FC | Morecambe";
const description =
  "About Middleton & Overton Sports FC, a grassroots football club in Middleton and Overton, Morecambe. Founded in 2004. Home at Middleton Park, Lancashire.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/about.html",
  ogDescription:
    "A grassroots football club representing Middleton and Overton in Morecambe, Lancashire. Mid Lancashire Football League. Home at Middleton Park.",
  twitterDescription:
    "A grassroots football club representing Middleton and Overton in Morecambe, Lancashire. Home at Middleton Park.",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero crumb="About" eyebrow="Who we are" title="About Middleton & Overton Sports FC" titleId="about-page-title">
        <p className="serif mt-10 max-w-2xl text-[clamp(1.6rem,3vw,2.5rem)] italic leading-tight text-ink/90">
          A grassroots football club in Morecambe, Lancashire
        </p>
      </PageHero>

      <section className="tk-invert section-y" aria-label="About the club">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <FadeIn className="lg:sticky lg:top-28">
              <div className="border-t border-ink pt-6">
                <p className="eyebrow text-subtle">In its current form</p>
                <p className="display mt-3 text-[clamp(5rem,12vw,9rem)] text-accent">2004</p>
                <p className="prose-club mt-4 text-subtle">
                  The club in its current form was founded in <strong className="text-ink">2004</strong>.{" "}
                  <Link href="/history.html">Club history</Link> covers the Overton and Middleton lineage, grounds, and
                  honours in detail.
                </p>
              </div>
              <div className="mt-10 border-t border-line pt-6">
                <p className="eyebrow text-subtle">League</p>
                <p className="condensed mt-2 text-xl font-bold uppercase">
                  Mid Lancashire Football League — First Division
                </p>
              </div>
            </FadeIn>
          </aside>

          <div className="prose-club text-[1.15rem] leading-relaxed lg:col-span-7 lg:col-start-6">
            <FadeIn>
              <p className="serif text-[clamp(1.6rem,2.6vw,2.2rem)] leading-snug italic">
                Middleton &amp; Overton Sports FC is a proud grassroots football club competing in the First Division of
                the <Ext href={site.links.league}>Mid Lancashire Football League</Ext>. Built on passion, community
                spirit, and a love for the game, the club represents the heart and identity of Middleton and Overton,
                just south of Morecambe.
              </p>
            </FadeIn>
            <FadeIn className="mt-10 border-t border-line pt-10">
              <p>
                Founded with the aim of bringing local talent together, we are more than just a football team; we are a
                community hub for adult football in this part of Lancashire. Our players, coaches, and supporters share a
                commitment to hard work, respect, and enjoyment both on and off the pitch. Every matchday is an
                opportunity to showcase not only our footballing ability but also the pride we have in representing our
                community.
              </p>
              <p>
                At Middleton &amp; Overton Sports FC, we focus on developing players, promoting teamwork, and creating an
                inclusive environment where everyone feels welcome. Whether it&rsquo;s competing for points in the league
                or supporting local initiatives, we strive to make a positive impact around Middleton, Overton, Heysham
                and Morecambe.
              </p>
            </FadeIn>
            <FadeIn>
              <p className="display my-14 border-l-2 border-accent pl-6 text-[clamp(2rem,4vw,3.25rem)] leading-[0.95]">
                As we continue to grow, our ambition remains clear: to compete at the highest level possible while
                staying true to our roots; playing honest football, supporting one another, and representing Middleton
                and Overton with pride.
              </p>
            </FadeIn>
            <FadeIn>
              <p>
                See our <Link href="/#league">league table, fixtures and results</Link>, meet{" "}
                <Link href="/#sponsors">current sponsors</Link>, or <Link href="/sponsor.html">become a sponsor</Link>.
                To play, help or support the club,{" "}
                <Link href="/#contact">contact Middleton &amp; Overton Sports FC</Link>.
              </p>
              <p className="text-subtle">
                Follow our <Ext href={site.links.facebook}>Facebook page</Ext> for match news and updates, and{" "}
                <Ext href={site.links.instagram}>Instagram</Ext> for photos from the pitch.
              </p>
            </FadeIn>
            <FadeIn className="mt-10 flex flex-wrap gap-3">
              <Btn href="/history.html" variant="primary">
                Club history
              </Btn>
              <Btn href="/sponsor.html">Become a sponsor</Btn>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-y" aria-labelledby="ground-heading">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-2 text-sky-bright">
              <PinIcon className="size-4" /> Home ground
            </p>
            <h2 id="ground-heading" className="display mt-5 text-[clamp(2.6rem,5vw,4.5rem)]">
              Middleton Park
            </h2>
            <p className="mt-6 text-subtle">
              <strong className="text-ink">Home ground:</strong> {site.ground.oneLine}
            </p>
            <a
              className="eyebrow mt-8 inline-flex items-center gap-2 border-b border-current pb-1 transition hover:text-sky-bright"
              href={site.ground.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open this location in Google Maps <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <FadeIn className="embed-frame h-[380px] md:h-[460px] lg:col-span-8">
            <iframe
              title="Middleton & Overton Sports FC on Google Maps"
              src={site.ground.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="grayscale-[0.3] invert-[0.9] hue-rotate-180"
            />
          </FadeIn>
        </div>
      </section>

      <JsonLd data={pageGraph({ path: "/about.html", name: title, description, crumb: "About" })} />
    </main>
  );
}
