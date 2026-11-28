import Link from "next/link";
import type { ReactNode } from "react";
import { SplitReveal } from "@toolkit/effects/text-reveal/SplitReveal";
import { Crest } from "./Crest";
import { ArrowLeft, PitchLines } from "./icons";

/** Inner-page header: breadcrumb, back link (both from the original pages), display h1. */
export function PageHero({
  crumb,
  title,
  titleId,
  eyebrow,
  children,
}: {
  crumb: string;
  title: string;
  titleId: string;
  eyebrow: string;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={titleId} className="relative isolate overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-16 md:pb-24">
      <div aria-hidden className="ambient-glow -z-10 opacity-70" />
      <PitchLines className="pitch-lines -z-10 h-full w-full" />
      <div aria-hidden className="pointer-events-none absolute -right-[8vw] top-[18%] -z-10 w-[46vw] max-w-[40rem] opacity-[0.07] md:top-[10%]">
        <Crest size={640} alt="" className="h-auto w-full" />
      </div>
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="eyebrow flex items-center gap-2 text-subtle">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-ink/30">
                /
              </li>
              <li aria-current="page" className="text-ink">
                {crumb}
              </li>
            </ol>
          </nav>
          <p>
            <Link href="/" className="group inline-flex items-center gap-2 text-sm text-subtle transition-colors hover:text-ink">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Back to home
            </Link>
          </p>
        </div>

        <p className="eyebrow mt-16 flex items-center gap-4 text-sky-bright md:mt-24">
          <span aria-hidden className="h-px w-10 bg-current" />
          {eyebrow}
        </p>
        <div id={titleId}>
          <SplitReveal as="h1" type="lines" trigger="load" delay={0.15} className="display mt-5 max-w-[14ch] text-[clamp(3.2rem,10vw,9.5rem)]">
            {title}
          </SplitReveal>
        </div>
        {children}
      </div>
    </section>
  );
}
