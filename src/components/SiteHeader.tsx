"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLockScroll } from "@toolkit/animations/lenis/SmoothScroll";
import { site } from "@/site";
import { Crest } from "./Crest";
import { ArrowUpRight, FacebookIcon, InstagramIcon } from "./icons";

const ease = [0.19, 1, 0.22, 1] as const;

function isCurrent(pathname: string, href: string) {
  if (href.includes("#")) return false;
  const base = href.replace(/\.html$/, "");
  return pathname === href || pathname === base;
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useLockScroll(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = site.nav.find((l) => isCurrent(pathname, l.href))?.href ?? null;
  const indicator = hovered ?? active;

  return (
    <>
      <header
        className="site-header fixed inset-x-0 top-0 z-50 border-b border-transparent"
        data-scrolled={scrolled || open ? "true" : "false"}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label={`${site.name} — home`}>
            <Crest
              size={44}
              priority
              alt="Middleton & Overton Sports FC crest"
              className="size-10 shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg] md:size-11"
            />
            <span className="display hidden text-[1.35rem] leading-none sm:block">
              Middleton <span className="text-sky-bright">&amp;</span> Overton
              <span className="eyebrow mt-1 block text-[0.6rem] tracking-[0.32em] text-subtle">Sports FC</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
              {site.nav.map((l) => {
                const current = isCurrent(pathname, l.href);
                return (
                  <li key={l.href} className="relative">
                    <Link
                      href={l.href}
                      aria-current={current ? "page" : undefined}
                      onMouseEnter={() => setHovered(l.href)}
                      onFocus={() => setHovered(l.href)}
                      onBlur={() => setHovered(null)}
                      className={`relative z-10 block px-3.5 py-2 text-[0.85rem] font-medium transition-colors duration-300 ${
                        indicator === l.href ? "text-canvas" : current ? "text-ink" : "text-ink/75 hover:text-ink"
                      }`}
                    >
                      {l.label}
                    </Link>
                    {indicator === l.href && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-[var(--radius-card)] bg-ink"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        aria-hidden
                      />
                    )}
                    {current && indicator !== l.href && (
                      <span aria-hidden className="absolute inset-x-3.5 -bottom-0.5 h-px bg-sky-bright" />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.links.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook — Middleton & Overton Sports FC"
              title="Facebook"
              className="hidden size-10 place-items-center rounded-full text-ink/80 transition hover:bg-ink/10 hover:text-ink md:grid"
            >
              <FacebookIcon className="size-[1.1rem]" />
            </a>
            <a
              href={site.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram — middletonandovertonsports"
              title="Instagram"
              className="hidden size-10 place-items-center rounded-full text-ink/80 transition hover:bg-ink/10 hover:text-ink md:grid"
            >
              <InstagramIcon className="size-[1.1rem]" />
            </a>
            <a
              href={site.links.shop}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden !min-h-10 !py-2 sm:inline-flex"
            >
              <span>Shop</span>
              <span className="btn-arrow">
                <ArrowUpRight />
                <ArrowUpRight />
              </span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="relative grid size-11 place-items-center rounded-full border border-ink/25 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span aria-hidden className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-ink transition-transform duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-ink transition-transform duration-500 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-canvas pt-[var(--header-h)] xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.7, ease } }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.5, ease } }}
            data-lenis-prevent
          >
            <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto pb-10 pt-6">
              <ul className="border-t border-line">
                {[{ label: "Home", href: "/" }, ...site.nav].map((l, i) => (
                  <motion.li
                    key={l.href}
                    className="border-b border-line"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.05, duration: 0.6, ease } }}
                  >
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={isCurrent(pathname, l.href) || (l.href === "/" && pathname === "/") ? "page" : undefined}
                      className="display flex items-baseline justify-between gap-4 py-4 text-[clamp(2.2rem,9vw,3.5rem)] transition-colors hover:text-sky-bright aria-[current=page]:text-sky-bright"
                    >
                      <span>{l.label}</span>
                      <span className="eyebrow tabular text-subtle">{String(i).padStart(2, "0")}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-8 flex flex-wrap items-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.6 } }}
              >
                <a href={site.links.shop} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <span>Shop</span>
                  <span className="btn-arrow">
                    <ArrowUpRight />
                    <ArrowUpRight />
                  </span>
                </a>
                <a
                  href={site.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook — Middleton & Overton Sports FC"
                  className="grid size-12 place-items-center rounded-full border border-ink/25"
                >
                  <FacebookIcon className="size-5" />
                </a>
                <a
                  href={site.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram — middletonandovertonsports"
                  className="grid size-12 place-items-center rounded-full border border-ink/25"
                >
                  <InstagramIcon className="size-5" />
                </a>
              </motion.div>
              <p className="mt-8 text-sm text-subtle">{site.ground.oneLine}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
