import { sponsors } from "@/site";
import { FadeIn } from "../FadeIn";
import { ArrowUpRight } from "../icons";

/** Sponsor logos on paper tiles (logos shown exactly as supplied, never recoloured). */
export function SponsorWall() {
  return (
    <FadeIn as="ul" stagger={0.07} className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-3 lg:grid-cols-5">
      {sponsors.map((s) => (
        <li key={s.name} className="bg-canvas">
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full min-h-[11rem] flex-col justify-between gap-6 p-5 transition-colors duration-500 hover:bg-[#fffdf9] md:min-h-[13rem]"
          >
            <span className="flex flex-1 items-center justify-center">
              {s.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.logo.src}
                  width={s.logo.width}
                  height={s.logo.height}
                  alt={s.alt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[4.5rem] w-auto max-w-[85%] object-contain transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.06]"
                />
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5 transition-transform duration-700 group-hover:scale-[1.06]" aria-hidden>
                    <span className="grid h-[1.85rem] min-w-[1.85rem] place-items-center rounded-[3px] bg-[#111827] px-1.5 text-[0.8rem] font-extrabold text-white transition-colors group-hover:bg-claret">
                      MN
                    </span>
                    <span className="text-[1.05rem] font-bold tracking-tight text-[#111827]">Coaching</span>
                  </span>
                  <span className="sr-only">{s.alt}</span>
                </>
              )}
            </span>
            <span className="flex items-center justify-between gap-2 border-t border-line pt-3 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-subtle transition-colors group-hover:text-ink">
              <span aria-hidden>{s.name}</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </li>
      ))}
    </FadeIn>
  );
}
