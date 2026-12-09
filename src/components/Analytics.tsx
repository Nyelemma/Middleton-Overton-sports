"use client";
import Script from "next/script";
import { useEffect } from "react";

/**
 * Google Analytics 4: property "Middleton & Overton Sports FC - middletonandovertonsportsfc.com"
 * (GA account "Google Ads Account"). Enhanced measurement covers page views (including in-site
 * navigation), scrolls, outbound clicks and more. On top of that:
 *  - sponsor_payment_click (option = the SumUp option clicked, page = where)
 *  - shop_click (page = where)
 * Only runs on the live domain, so local/preview builds never pollute the data.
 */
export const GA_ID = "G-SNLGEX6J77";
const LIVE_HOSTS = ["middletonandovertonsportsfc.com", "www.middletonandovertonsportsfc.com"];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function Analytics() {
  useEffect(() => {
    if (!LIVE_HOSTS.includes(window.location.hostname)) return;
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
  }, []);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`if (${JSON.stringify(LIVE_HOSTS)}.indexOf(location.hostname) > -1) {
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
}`}
      </Script>
    </>
  );
}
