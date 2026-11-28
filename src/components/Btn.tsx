import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./icons";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  /** Opens in a new tab with rel="noopener noreferrer" (same as the original external links). */
  external?: boolean;
};

/** Link styled as a button: fill wipes up on hover, arrow swaps. */
export function Btn({ href, children, variant = "ghost", className = "", external }: Props) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const cls = `btn ${variant === "primary" ? "btn-primary" : ""} ${className}`.trim();
  const arrow = isExternal ? (
    <span className="btn-arrow">
      <ArrowUpRight />
      <ArrowUpRight />
    </span>
  ) : (
    <span className="btn-arrow is-right">
      <ArrowRight />
      <ArrowRight />
    </span>
  );
  if (isExternal) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
        <span>{children}</span>
        {arrow}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      <span>{children}</span>
      {arrow}
    </Link>
  );
}

/** External text link (new tab, noopener) — mirrors the original's target/rel on every external link. */
export function Ext({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
