import Image from "next/image";
import Link from "next/link";
import { isStaff, sponsorsOf, statsOf, type Player } from "@/content/players";
import { Crest } from "../Crest";
import { ArrowRight } from "../icons";

/** Squad card: photo slot ("Image coming soon"), name, positions, sponsor. */
export function PlayerCard({ player, groupShort }: { player: Player; groupShort: string }) {
  const initials = `${player.first[0]}${player.last[0]}`;
  const stats = statsOf(player);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 hover:border-ink/40">
      {/* Photo slot: the uploaded photo (Pages CMS) or an "Image coming soon" placeholder. */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(120%_90%_at_70%_15%,color-mix(in_oklab,var(--color-claret)_75%,transparent),transparent_70%),linear-gradient(180deg,#1a1216,#0e0b0d)]">
        {player.photo ? (
          <Image
            src={player.photo}
            alt={`${player.first} ${player.last}`}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <>
            <div aria-hidden className="absolute -right-[18%] -bottom-[12%] w-[78%] opacity-[0.12] transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-6">
              <Crest size={320} alt="" className="h-auto w-full" />
            </div>
            <span
              aria-hidden
              className="display absolute left-4 top-3 text-[5.5rem] leading-none text-transparent [-webkit-text-stroke:1px_color-mix(in_oklab,white_35%,transparent)]"
            >
              {initials}
            </span>
            <p className="eyebrow absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-10 text-[0.62rem] text-white/75">
              <span aria-hidden className="h-px w-5 bg-sky-bright" />
              Image coming soon
            </p>
          </>
        )}
        <span className="eyebrow absolute right-4 top-4 rounded-full bg-black/35 px-2.5 py-1 text-[0.6rem] text-white/80 backdrop-blur">
          {groupShort}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <h3 className="display leading-[0.9]">
          <span className="block text-[1.05rem] text-subtle">{player.first}</span>
          <span className="block text-[clamp(1.7rem,2.4vw,2.1rem)]">{player.last}</span>
        </h3>
        <p className="mt-3 text-sm leading-snug text-ink/80">{player.positions}</p>

        {isStaff(player) ? null : stats ? (
          <dl
            className="mt-4 grid grid-cols-4 gap-px overflow-hidden rounded-[4px] border border-line bg-line"
            aria-label={`${player.first} ${player.last}: ${stats.apps} ${stats.apps === 1 ? "app" : "apps"}, ${stats.assists} ${stats.assists === 1 ? "assist" : "assists"}, ${stats.goals} ${stats.goals === 1 ? "goal" : "goals"}, ${stats.potm} POTM`}
          >
            {(
              [
                ["Apps", stats.apps],
                ["Assists", stats.assists],
                ["Goals", stats.goals],
                ["POTM", stats.potm],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="flex flex-col-reverse bg-canvas px-1 py-2 text-center">
                <dt className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.08em] text-subtle">{k}</dt>
                <dd className="display tabular text-[1.35rem] leading-none">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-4 rounded-[4px] border border-dashed border-line px-3 py-2.5 text-xs text-subtle">
            No Full-Time stats recorded yet
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="border-t border-line pt-3">
            <p className="eyebrow text-[0.6rem] text-subtle">Sponsored by</p>
            {sponsorsOf(player).length ? (
              <ul className="mt-1.5 space-y-1">
                {sponsorsOf(player).map((s) => (
                  <li key={s} className="condensed text-base font-bold uppercase leading-tight tracking-wide text-sky-bright">
                    {s}
                  </li>
                ))}
              </ul>
            ) : (
              <Link
                href="/sponsor.html"
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 transition-colors hover:text-sky-bright"
              >
                Available to sponsor
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                <span className="sr-only"> — {player.first} {player.last}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
