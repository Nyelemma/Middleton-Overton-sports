import Link from "next/link";
import { Marquee } from "@toolkit/effects/marquee/Marquee";
import { HomeHero } from "@/components/home/HomeHero";
import { SectionHead } from "@/components/SectionHead";
import { FadeIn } from "@/components/FadeIn";
import { FullTimeWidget } from "@/components/FullTimeWidget";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/home/Faq";
import { SponsorWall } from "@/components/home/SponsorWall";
import { Btn, Ext } from "@/components/Btn";
import { JsonLd } from "@/components/JsonLd";
import { ArrowUpRight, FacebookIcon, InstagramIcon, PinIcon } from "@/components/icons";
import { pageMetadata } from "@/lib/seo";
import { fullTimeWidgets, site } from "@/site";
import { faqs, homeJsonLd } from "@/content/home";

export const metadata = pageMetadata({
  title: "Middleton & Overton Sports FC | Morecambe Football Club",
  description:
    "Middleton & Overton Sports FC — grassroots football in Middleton, Morecambe. League table, fixtures and results from Middleton Park, LA3 3LG.",
  path: "/",
  ogDescription:
    "Grassroots football club based at Middleton Park in Middleton, Morecambe. League table, fixtures and results from the Mid Lancashire Football League.",
  twitterDescription:
    "Grassroots football club based at Middleton Park in Middleton, Morecambe. Mid Lancashire Football League fixtures and results.",
});

function PanelHeader({ title, live = true }: { title: string; live?: boolean }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 md:px-6">
      <div>
        {live && (
          <p className="eyebrow flex items-center gap-2 text-[0.62rem] text-sky-bright">
            <span className="live-dot" aria-hidden /> Live data
          </p>
        )}
        <h3 className="condensed mt-1.5 text-lg font-bold uppercase tracking-wide">{title}</h3>
      </div>
      <a
        className="eyebrow inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-[0.62rem] transition hover:border-ink hover:bg-ink hover:text-canvas"
        href={site.links.fullTime}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open on Full-Time <span aria-hidden>↗</span>
      </a>
    </header>
  );
}

export default function Home() {
  const [table, fixtures, results] = fullTimeWidgets;
  return (
    <main id="main">
      <HomeHero />

      {/* 01 — Club intro */}
      <section className="tk-invert section-y" aria-labelledby="intro-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <SectionHead
            index="01"
            eyebrow="The club"
            id="intro-title"
            title="A football club for Middleton and Overton"
            className="lg:col-span-6"
          />
          <FadeIn className="prose-club text-[1.15rem] leading-relaxed lg:col-span-5 lg:col-start-8 lg:pt-14">
            <p className="serif text-[1.7rem] leading-snug italic">
              Middleton &amp; Overton Sports FC is an adult grassroots football club based at Middleton Park in
              Middleton, Morecambe. We represent the villages of Middleton and Overton and welcome players and
              supporters from Heysham and the wider Lancashire coast.
            </p>
            <p>
              The first team competes in the <Ext href={site.links.league}>Mid Lancashire Football League</Ext>{" "}
              First Division. Live standings, upcoming fixtures and recent results are published below through The FA
              Full-Time, and <Link href="/about.html">the About page</Link> explains who we are today.{" "}
              <Link href="/history.html">Club history</Link> covers the Overton, Middleton and TIC Dynamos lineage.
              Local businesses can <Link href="/sponsor.html">sponsor the club</Link> or{" "}
              <Link href="/#contact">get in touch</Link>.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="overflow-hidden border-y border-claret bg-claret py-5" aria-hidden>
        <Marquee duration={36} gap="3rem" fade={false} pauseOnHover={false}>
          {["Middleton", "Overton", "Heysham", "Morecambe", "Middleton Park", "Grassroots football in Morecambe"].map(
            (w) => (
              <span key={w} className="display flex items-center gap-12 text-[clamp(2rem,4vw,3.25rem)] text-white">
                {w}
                <span className="inline-block size-2.5 rotate-45 bg-sky-bright" />
              </span>
            ),
          )}
        </Marquee>
      </div>

      {/* 02 — League centre */}
      <section id="league" className="section-y relative" aria-labelledby="league-title">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <SectionHead
              index="02"
              eyebrow="Matchday centre"
              id="league-title"
              title={<>League table, fixtures &amp; results</>}
              className="lg:col-span-7"
            />
            <FadeIn className="prose-club text-subtle lg:col-span-5 lg:pt-14">
              <p>
                Middleton &amp; Overton Sports FC play in the First Division of the{" "}
                <Ext href={site.links.league}>Mid Lancashire Football League</Ext>, an English Football Accredited
                competition for adult grassroots sides across Lancashire. Home matches are played at Middleton Park.
              </p>
              <p>
                The live division table, upcoming fixtures and recent results below are loaded from The FA Full-Time.
                We do not copy scores or dates onto this page, so always treat the widgets — or the official competition
                page — as the source if anything looks out of date.
              </p>
            </FadeIn>
          </div>

          <FadeIn className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-line py-4 text-sm">
            <span className="eyebrow text-subtle">Official listings:</span>
            <a className="link" href={site.links.fullTime} target="_blank" rel="noopener noreferrer">
              Mid Lancashire Football League on The FA Full-Time
            </a>
            <a className="link" href={site.links.leagueClubPage} target="_blank" rel="noopener noreferrer">
              Club page on midlancsfl.com
            </a>
            <Link className="link" href="/about.html">
              About the club
            </Link>
            <Link className="link" href="/#contact">
              Contact
            </Link>
          </FadeIn>

          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            <FadeIn className="panel min-w-0 lg:sticky lg:top-24 lg:col-span-7 lg:self-start">
              <PanelHeader title={table.title} />
              <div className="px-3 pb-5 md:px-5">
                <FullTimeWidget code={table.code} kind="table" />
              </div>
            </FadeIn>
            <div className="grid min-w-0 grid-cols-1 gap-5 lg:col-span-5">
              <FadeIn className="panel min-w-0" delay={0.1}>
                <PanelHeader title={fixtures.title} />
                <div className="px-3 pb-5 md:px-5">
                  <FullTimeWidget code={fixtures.code} kind="fixtures" />
                </div>
              </FadeIn>
              <FadeIn className="panel min-w-0" delay={0.2}>
                <PanelHeader title={results.title} />
                <div className="px-3 pb-5 md:px-5">
                  <FullTimeWidget code={results.code} kind="results" maxResults={results.maxResults} />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Sponsors */}
      <section id="sponsors" className="tk-invert section-y" aria-labelledby="sponsors-title">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <SectionHead index="03" eyebrow="Partners" id="sponsors-title" title="Our sponsors" className="lg:col-span-6" />
            <FadeIn className="prose-club lg:col-span-5 lg:col-start-8 lg:pt-14">
              <p>
                Local and national partners help keep grassroots football going at Middleton Park. We are grateful to
                our sponsors for backing Middleton &amp; Overton Sports FC.
              </p>
              <p>
                To sponsor the club or donate online, visit our <Link href="/sponsor.html">sponsor page</Link>.
              </p>
            </FadeIn>
          </div>
          <SponsorWall />
        </div>
      </section>

      {/* 04 — Photos */}
      <section id="instagram" className="section-y relative overflow-hidden" aria-labelledby="instagram-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead index="04" eyebrow="Photos" id="instagram-title" title="Photos on Instagram" />
            <FadeIn className="prose-club mt-8 text-subtle">
              <p>
                Matchday photos from Middleton Park and around the club, posted by{" "}
                <strong className="text-ink">{site.links.instagramHandle}</strong>. Instagram may ask you to log in inside
                the embed on some devices; you can always view the full profile in the app or browser.
              </p>
            </FadeIn>
            <FadeIn className="mt-8">
              <Btn href={site.links.instagram} variant="primary">
                Open {site.links.instagramHandle} on Instagram
              </Btn>
            </FadeIn>
          </div>
          <FadeIn className="lg:col-span-6 lg:col-start-7">
            <div className="relative mx-auto max-w-[34rem]">
              <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-claret/25 blur-3xl" />
              <div className="embed-frame h-[640px] bg-white md:h-[720px]">
                <iframe
                  title="Instagram — Middleton and Overton Sports"
                  src="https://www.instagram.com/middletonandovertonsports/embed/"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 05 — FAQ */}
      <section id="faq" className="tk-invert section-y" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHead index="05" eyebrow="FAQ" id="faq-title" title="Club questions" />
              <p className="mt-8 text-subtle">
                Short answers about where we play, the league we compete in, and how to get involved with Middleton
                &amp; Overton Sports FC.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      {/* 06 — Contact */}
      <section id="contact" className="section-y relative overflow-hidden" aria-labelledby="contact-title">
        <div aria-hidden className="ambient-glow -z-10 opacity-60" />
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <SectionHead
              index="06"
              eyebrow="Contact"
              id="contact-title"
              title="Contact Middleton & Overton Sports FC"
              className="lg:col-span-8"
            />
            <FadeIn className="text-subtle lg:col-span-4 lg:pt-14">
              <p>
                Get in touch about playing, supporting or sponsoring the club. You can send a message below, or reach
                us on Facebook and Instagram. We are based at Middleton Park in Middleton, Morecambe.
              </p>
            </FadeIn>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <FadeIn className="panel flex flex-col overflow-hidden lg:col-span-7">
              <div className="flex flex-1 flex-col">
                <div className="flex flex-wrap items-end justify-between gap-8 p-6 md:p-8">
                  <div>
                    <h3 className="eyebrow flex items-center gap-2 text-sky-bright">
                      <PinIcon className="size-4" /> Find us
                    </h3>
                    <address className="display mt-5 text-[clamp(2rem,3.2vw,2.75rem)] not-italic leading-[0.95]">
                      Middleton Park
                      <br />
                      Middleton Rd
                      <br />
                      Middleton, Morecambe
                      <br />
                      <span className="text-sky-bright">LA3 3LG</span>
                    </address>
                  </div>
                  <a
                    className="eyebrow inline-flex items-center gap-2 self-start border-b border-current pb-1 transition hover:text-sky-bright"
                    href={site.ground.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
                <div className="relative min-h-[340px] flex-1 border-t border-line">
                  <iframe
                    title="Middleton & Overton Sports FC on Google Maps"
                    src={site.ground.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0 grayscale-[0.3] invert-[0.9] hue-rotate-180"
                  />
                </div>
              </div>
            </FadeIn>

            <div className="grid min-w-0 grid-cols-1 gap-5 lg:col-span-5">
              <FadeIn className="panel p-6 md:p-8" delay={0.1}>
                <h3 className="condensed text-2xl font-bold uppercase">Message the club</h3>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </FadeIn>
              <FadeIn className="panel p-6 md:p-8" delay={0.2}>
                <h3 className="condensed text-2xl font-bold uppercase">Social</h3>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  <li>
                    <a
                      href={site.links.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 py-4 transition-colors hover:text-sky-bright"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#1877f2] text-white">
                        <FacebookIcon className="size-5" />
                      </span>
                      <span className="flex-1">Facebook — Middleton &amp; Overton Sports FC</span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.links.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 py-4 transition-colors hover:text-sky-bright"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(45deg,#f58529,#dd2a7b,#8134af)] text-white">
                        <InstagramIcon className="size-5" />
                      </span>
                      <span className="flex-1">Instagram — {site.links.instagramHandle}</span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                </ul>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={homeJsonLd} />
    </main>
  );
}
