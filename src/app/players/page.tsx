import { PageHero } from "@/components/PageHero";
import { FadeIn } from "@/components/FadeIn";
import { Btn } from "@/components/Btn";
import { JsonLd, pageGraph } from "@/components/JsonLd";
import { PlayerCard } from "@/components/players/PlayerCard";
import { groups, isStaff, players, playerStatsUrl, sponsorsOf, squadSeason, statsUpdated } from "@/content/players";
import { pageMetadata } from "@/lib/seo";

const title = "Players | Middleton & Overton Sports FC";
const description = `The Middleton & Overton Sports FC first-team squad for ${squadSeason}: goalkeepers, defenders, midfielders and attackers, with player sponsors.`;

export const metadata = pageMetadata({
  title,
  description,
  path: "/players.html",
  ogDescription: `Meet the ${squadSeason} Middleton & Overton Sports FC squad and their player sponsors.`,
  twitterDescription: `Meet the ${squadSeason} Middleton & Overton Sports FC squad.`,
});

export default function PlayersPage() {
  const sponsored = players.reduce((n, p) => n + sponsorsOf(p).length, 0);
  return (
    <main id="main">
      <PageHero crumb="Players" eyebrow={`First team · ${squadSeason}`} title="The squad" titleId="players-page-title">
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <dl className="flex gap-10">
            <div>
              <dt className="eyebrow text-subtle">Players</dt>
              <dd className="display tabular mt-2 text-5xl">{players.filter((p) => !isStaff(p)).length}</dd>
            </div>
            <div>
              <dt className="eyebrow text-subtle">Player sponsors</dt>
              <dd className="display tabular mt-2 text-5xl">{sponsored}</dd>
            </div>
          </dl>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="text-sm text-subtle">
              Season stats from The FA Full-Time, updated every Sunday · last updated{" "}
              <time dateTime={statsUpdated} className="text-ink">
                {new Date(`${statsUpdated}T12:00:00Z`).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </p>
            <div className="flex flex-wrap gap-3">
            <Btn href={playerStatsUrl} variant="primary">
              Season stats on The FA Full-Time
            </Btn>
            <Btn href="/sponsor.html">Sponsor a player</Btn>
            </div>
          </div>
        </div>
      </PageHero>

      {/* Jump links per position group */}
      <nav
        aria-label="Positions"
        className="sticky top-[var(--header-h)] z-20 border-y border-line bg-canvas/90 backdrop-blur"
      >
        <ul className="container-x flex gap-2 overflow-x-auto py-3">
          {groups.map((g) => (
            <li key={g.id} className="shrink-0">
              <a
                href={`#${g.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
              >
                {g.label}
                <span className="tabular text-xs text-subtle">{players.filter((p) => p.group === g.id).length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x space-y-24 py-20 md:py-28">
        {groups.map((g, gi) => {
          const list = players.filter((p) => p.group === g.id);
          return (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-40">
              <div className="flex items-end justify-between gap-6 border-t border-ink pt-6">
                <div className="flex items-baseline gap-5">
                  <span className="eyebrow tabular text-sky-bright">{String(gi + 1).padStart(2, "0")}</span>
                  <h2 id={`${g.id}-title`} className="display text-[clamp(2.6rem,6vw,5rem)]">
                    {g.label}
                  </h2>
                </div>
                <span className="display tabular text-[clamp(2rem,4vw,3.5rem)] text-transparent [-webkit-text-stroke:1px_var(--color-subtle)]">
                  {String(list.length).padStart(2, "0")}
                </span>
              </div>
              <FadeIn
                as="ul"
                stagger={0.05}
                className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
              >
                {list.map((p) => (
                  <li key={`${p.first}-${p.last}`}>
                    <PlayerCard player={p} groupShort={g.short} />
                  </li>
                ))}
              </FadeIn>
            </section>
          );
        })}

        <FadeIn className="panel grid gap-8 p-6 md:grid-cols-12 md:p-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-sky-bright">Back a player</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,4.5vw,3.75rem)]">Sponsor a Middleton &amp; Overton player</h2>
            <p className="mt-5 max-w-xl text-subtle">
              Player sponsorship is one of the club&rsquo;s sponsorship options. Please add a note so we can contact you
              regarding your requirements if applicable.
            </p>
          </div>
          <div className="flex flex-col items-start justify-end gap-3 md:col-span-5 md:items-end">
            <Btn href="https://pay.sumup.com/b2c/Q40QVEJB" variant="primary">
              Player sponsorship
            </Btn>
            <Btn href="/sponsor.html">All sponsorship options</Btn>
          </div>
        </FadeIn>
      </div>

      <JsonLd data={pageGraph({ path: "/players.html", name: title, description, crumb: "Players" })} />
    </main>
  );
}
