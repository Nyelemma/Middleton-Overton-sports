import type { ReactNode } from "react";
import { PlusIcon } from "../icons";

/** Native <details> accordion: keyboard + screen-reader friendly, works without JS. */
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="border-t border-ink">
      {items.map((item, i) => (
        <details key={item.q} className="faq-item group border-b border-line" name="faq">
          <summary className="flex items-start gap-5 py-6 md:gap-8">
            <span className="eyebrow tabular mt-1.5 w-6 shrink-0 text-subtle">{String(i + 1).padStart(2, "0")}</span>
            <span className="condensed flex-1 text-[clamp(1.2rem,2.1vw,1.6rem)] font-bold leading-tight transition-colors group-hover:text-accent">
              {item.q}
            </span>
            <span className="faq-icon mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-line group-open:border-ink group-open:bg-ink group-open:text-canvas">
              <PlusIcon className="size-4" />
            </span>
          </summary>
          <div className="prose-club pb-7 pl-11 pr-12 text-subtle md:pl-14">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
