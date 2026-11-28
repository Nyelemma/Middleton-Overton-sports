import type { ReactNode } from "react";
import { SplitReveal } from "@toolkit/effects/text-reveal/SplitReveal";

/** Editorial section header: index + eyebrow rule, then a revealed display title. */
export function SectionHead({
  index,
  eyebrow,
  title,
  id,
  as = "h2",
  className = "",
  size = "lg",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
  size?: "lg" | "xl";
}) {
  return (
    <div className={className}>
      <p className="eyebrow flex items-center gap-4 text-subtle">
        {index && <span className="tabular text-sky-bright">{index}</span>}
        <span aria-hidden className="h-px w-10 bg-current opacity-50" />
        <span>{eyebrow}</span>
      </p>
      <div id={id}>
        <SplitReveal
          as={as}
          type="lines"
          className={`display mt-5 ${
            size === "xl" ? "text-[clamp(3rem,9vw,8.5rem)]" : "text-[clamp(2.6rem,6.2vw,5.6rem)]"
          }`}
        >
          {title}
        </SplitReveal>
      </div>
    </div>
  );
}
