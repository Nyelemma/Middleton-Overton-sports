"use client";
import Script from "next/script";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * Google Analytics 4 behind cookie consent (UK PECR / GDPR): nothing from Google loads and no
 * analytics cookies are set until the visitor clicks "Accept". The choice is stored in
 * localStorage; the footer's "Cookie settings" link reopens the banner.
 *
 * Property "Middleton & Overton Sports FC - middletonandovertonsportsfc.com" (GA account
 * "Google Ads Account"). Enhanced measurement covers page views, scrolls and outbound clicks; on
 * top of that: sponsor_payment_click (option, page) and shop_click (page).
 * Only reports from the live domain, so previews and local builds never pollute the data.
 */
export const GA_ID = "G-SNLGEX6J77";
const LIVE_HOSTS = ["middletonandovertonsportsfc.com", "www.middletonandovertonsportsfc.com"];
const STORAGE_KEY = "mo-analytics-consent";
export const OPEN_COOKIE_SETTINGS = "mo:cookie-settings";

type Choice = "granted" | "denied" | null;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function readChoice(): Choice {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

/** Remove Google Analytics cookies (_ga, _ga_<id>) after a visitor withdraws consent. */
function clearGaCookies() {
  const host = location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!/^_ga/.test(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

export function Analytics() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const live = typeof window !== "undefined" && LIVE_HOSTS.includes(window.location.hostname);

  useEffect(() => {
    const c = readChoice();
    setChoice(c);
    setBannerOpen(c === null);
    setReady(true);
    const reopen = () => setBannerOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  const decide = useCallback((c: "granted" | "denied") => {
    try {
      localStorage.setItem(STORAGE_KEY, c);
    } catch {
      /* private mode: choice lasts for this page view only */
    }
    window[`ga-disable-${GA_ID}`] = c === "denied";
    if (c === "denied") clearGaCookies();
    setChoice(c);
    setBannerOpen(false);
  }, []);

  // Club-specific events (only once analytics is running).
  useEffect(() => {
    if (!live || choice !== "granted") return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !window.gtag) return;
      let host = "";
      try {
        host = new URL(a.href).hostname;
      } catch {
        return;
      }
      const page = window.location.pathname;
      const label = (a.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 100);
      if (host === "pay.sumup.com") window.gtag("event", "sponsor_payment_click", { option: label, page });
      else if (host.endsWith("deco-football.com")) window.gtag("event", "shop_click", { page });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [live, choice]);

  return (
    <>
      {live && choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window['ga-disable-${GA_ID}'] = false;
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}

      <AnimatePresence>
        {ready && bannerOpen && (
          <motion.section
            role="region"
            aria-label="Cookie choices"
            className="fixed inset-x-3 bottom-3 z-[90] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.4 } }}
            exit={{ opacity: 0, y: 16, transition: { duration: 0.3 } }}
          >
            <div className="rounded-[var(--radius-card)] border border-line bg-surface/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur md:p-6">
              <p className="eyebrow flex items-center gap-2 text-sky-bright">
                <span aria-hidden className="h-px w-5 bg-current" /> Cookies
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">
                We&rsquo;d like to use Google Analytics cookies to understand how people use this website, so we can
                improve it. They&rsquo;re only set if you accept, and you can change your mind any time using
                &ldquo;Cookie settings&rdquo; at the bottom of the page.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => decide("denied")} className="btn justify-center !min-h-11">
                  <span>No thanks</span>
                </button>
                <button type="button" onClick={() => decide("granted")} className="btn btn-primary justify-center !min-h-11">
                  <span>Accept</span>
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

/** Footer link that reopens the cookie banner. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>
      Cookie settings
    </button>
  );
}
