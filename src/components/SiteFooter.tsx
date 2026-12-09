import Link from "next/link";
import { site } from "@/site";
import { Crest } from "./Crest";
import { Year } from "./Year";
import { CookieSettingsButton } from "./Analytics";
import { ArrowUpRight, FacebookIcon, InstagramIcon } from "./icons";

const clubLinks = [
  { label: "Home", href: "/" },
  { label: "About the club", href: "/about.html" },
  { label: "Club history", href: "/history.html" },
  { label: "Players", href: "/players.html" },
  { label: "Sponsor us", href: "/sponsor.html" },
  { label: "Club questions", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-canvas pt-20 pb-8">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-4" aria-label={`${site.name} — home`}>
              <Crest size={88} className="size-20" alt="Middleton & Overton Sports FC crest" />
              <span className="display text-3xl">
                Middleton &amp; Overton
                <span className="block text-sky-bright">Sports FC</span>
              </span>
            </Link>
            <address className="mt-8 not-italic text-subtle">{site.ground.oneLine}</address>
            <div className="mt-6 flex gap-2" aria-label="Social">
              <a
                href={site.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid size-11 place-items-center rounded-full border border-line transition hover:border-ink hover:bg-ink hover:text-canvas"
              >
                <FacebookIcon className="size-[1.1rem]" />
              </a>
              <a
                href={site.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-full border border-line transition hover:border-ink hover:bg-ink hover:text-canvas"
              >
                <InstagramIcon className="size-[1.1rem]" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-subtle">The club</p>
            <ul className="mt-5 space-y-2.5">
              {clubLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-plain transition-colors hover:text-sky-bright">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow text-subtle">Elsewhere</p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a href={site.links.shop} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-sky-bright">
                  Club shop <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <span className="text-subtle">League data: </span>
                <a href={site.links.fullTime} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-sky-bright">
                  The FA Full-Time <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a href={site.links.league} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-sky-bright">
                  Mid Lancashire Football League <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="display pointer-events-none mt-20 select-none whitespace-nowrap text-[clamp(3rem,15.5vw,15.5rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_var(--color-line)]"
        >
          Middleton &amp; Overton
        </p>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-line pt-6 text-sm text-subtle sm:flex-row">
          <p>
            &copy; <Year /> {site.name}.
          </p>
          <div className="flex gap-6">
            <CookieSettingsButton className="hover:text-ink" />
            <a href="#top" className="hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
