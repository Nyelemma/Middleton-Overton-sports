import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FadeIn } from "@/components/FadeIn";
import { JsonLd, pageGraph } from "@/components/JsonLd";
import { HistoryToc } from "@/components/history/HistoryToc";
import { TeamNumbersChart } from "@/components/history/TeamNumbersChart";
import { HonoursExplorer } from "@/components/history/HonoursExplorer";
import { groundHistory, nameEvolution, restarted } from "@/content/history";
import { pageMetadata } from "@/lib/seo";

const title = "Middleton & Overton Sports FC History | Morecambe";
const description =
  "History of Middleton & Overton Sports FC: Overton FC, Middleton football, TIC Dynamos, grounds from Heysham to Middleton Park, and honours through the years.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/history.html",
  ogDescription:
    "Name changes, grounds and honours from Overton FC and Middleton sides through TIC Dynamos to today’s club at Middleton Park, Morecambe.",
  twitterDescription: "Name changes, grounds and honours from Overton FC through TIC Dynamos to today’s Morecambe club.",
});

function Subheading({ id, index, children }: { id: string; index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-5 border-t border-ink pt-6">
      <span className="eyebrow tabular text-sky-bright">{index}</span>
      <h2 id={id} className="display text-[clamp(2.4rem,5.5vw,4.75rem)]">
        {children}
      </h2>
    </div>
  );
}

export default function HistoryPage() {
  return (
    <main id="main" className="history-main">
      <PageHero
        crumb="History"
        eyebrow="The historical record"
        title="Middleton & Overton Sports FC history"
        titleId="history-page-title"
      >
        <p className="mt-10 max-w-2xl text-lg text-ink/85 md:text-xl">
          A recorded timeline of names, grounds and honours for football in Middleton and Overton — from Overton FC and
          earlier Middleton sides, through TIC Dynamos, to today’s club at Middleton Park in Morecambe.
        </p>
      </PageHero>

      <div className="container-x grid gap-12 pb-24 lg:grid-cols-12">
        <aside className="min-w-0 lg:col-span-3">
          <div className="sticky top-[calc(var(--header-h)+0.5rem)] z-10 -mx-[var(--gutter)] bg-canvas/90 px-[var(--gutter)] py-4 backdrop-blur lg:top-28 lg:mx-0 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
            <HistoryToc />
          </div>
        </aside>

        <div className="min-w-0 space-y-28 lg:col-span-9">
          {/* Overview */}
          <section id="overview" aria-labelledby="overview-title" className="scroll-mt-32">
            <Subheading id="overview-title" index="01">
              Overview
            </Subheading>
            <FadeIn className="prose-club mt-8 max-w-3xl text-[1.1rem] text-ink/90">
              <p>
                The club lineage has moved from Overton-based sides through shared Middleton &amp; Overton setups, the
                TIC Dynamos era, to today&rsquo;s Middleton &amp; Overton Sports FC, a grassroots football club based at
                Middleton Park, Morecambe. <Link href="/about.html">About the club</Link> covers who we are now; this page
                keeps the historical record as it was written down.
              </p>
            </FadeIn>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              <FadeIn className="panel p-6 md:col-span-2 md:p-8">
                <p className="eyebrow text-subtle">Name evolution</p>
                <ol className="mt-6 space-y-0">
                  {nameEvolution.map((name, i) => {
                    const last = i === nameEvolution.length - 1;
                    return (
                      <li key={name} className="relative flex gap-5 pb-5 last:pb-0">
                        {!last && <span aria-hidden className="absolute left-[7px] top-5 bottom-0 w-px bg-line" />}
                        <span
                          aria-hidden
                          className={`relative mt-1.5 size-[15px] shrink-0 rounded-full border-2 ${
                            last ? "border-sky-bright bg-sky-bright" : "border-subtle bg-canvas"
                          }`}
                        />
                        <span
                          className={`condensed text-[clamp(1.2rem,2.2vw,1.6rem)] font-bold uppercase leading-tight ${
                            last ? "text-sky-bright" : ""
                          }`}
                        >
                          {name}
                          {!last && <span className="sr-only"> →</span>}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </FadeIn>
              <FadeIn className="panel flex flex-col justify-between bg-claret/30 p-6 md:p-8" delay={0.1}>
                <p className="eyebrow text-subtle">Re-started</p>
                <div className="mt-8">
                  <p className="display text-[clamp(3rem,6vw,4.5rem)]">{restarted.season}</p>
                  <p className="mt-3 text-lg">— {restarted.by}</p>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Ground history */}
          <section id="ground" aria-labelledby="ground-title" className="scroll-mt-32">
            <Subheading id="ground-title" index="02">
              Ground history
            </Subheading>
            <p className="mt-6 text-subtle">Where teams trained and played by season (youth / club notes as recorded).</p>
            <div className="history-table-wrap mt-10" role="region" aria-label="Ground history by season" tabIndex={0}>
              <table className="w-full border-collapse">
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Season</th>
                    <th scope="col">Ground &amp; notes</th>
                  </tr>
                </thead>
                <tbody className="relative">
                  {groundHistory.map((row) => (
                    <tr key={row.season} className="group">
                      <th
                        scope="row"
                        className="display tabular w-28 py-4 pr-6 text-left align-top text-[1.6rem] leading-none text-subtle transition-colors group-hover:text-sky-bright md:w-40 md:text-[2rem]"
                      >
                        {row.season}
                      </th>
                      <td className="relative border-l border-line py-4 pl-7 align-top">
                        <span
                          aria-hidden
                          className="absolute top-[1.35rem] -left-[5px] size-[9px] rounded-full bg-line transition-colors group-hover:bg-sky-bright"
                        />
                        <span className="text-[1.05rem] text-ink/90">{row.notes}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Team numbers */}
          <section id="team-numbers" aria-labelledby="team-numbers-title" className="scroll-mt-32">
            <Subheading id="team-numbers-title" index="03">
              North Lancs team numbers
            </Subheading>
            <p className="mt-6 text-subtle">Number of teams in the North Lancashire league by season (as recorded).</p>
            <div className="panel mt-10 p-5 md:p-8">
              <TeamNumbersChart />
            </div>
          </section>

          {/* Honours */}
          <section id="honours" aria-labelledby="honours-title" className="scroll-mt-32">
            <Subheading id="honours-title" index="04">
              Honours &amp; competition history
            </Subheading>
            <div className="mt-10">
              <HonoursExplorer />
            </div>

            <p className="mt-20 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm">
              <Link className="link" href="/about.html">
                About the club
              </Link>
              <Link className="link" href="/">
                Home
              </Link>
              <Link className="link" href="/#league">
                League, fixtures &amp; results
              </Link>
              <Link className="link" href="/#contact">
                Contact
              </Link>
            </p>
          </section>
        </div>
      </div>

      <JsonLd data={pageGraph({ path: "/history.html", name: title, description, crumb: "History" })} />
    </main>
  );
}
