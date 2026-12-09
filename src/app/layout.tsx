import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { SmoothScroll } from "@toolkit/animations/lenis/SmoothScroll";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { IntroLoader } from "@/components/IntroLoader";
import { Analytics } from "@/components/Analytics";
import { INTRO_SCRIPT } from "@/lib/intro";
import { site } from "@/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  applicationName: site.name,
  icons: {
    icon: [{ url: "/images/favicon-32.png", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* tk-js lets CSS hide text GSAP will reveal (no-JS users always see content).
            INTRO_SCRIPT decides before first paint whether the crest intro plays. */}
        <script
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("tk-js");${INTRO_SCRIPT}` }}
        />
        <link rel="preconnect" href="https://fulltime.thefa.com" />
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://www.instagram.com" />
      </head>
      <body id="top">
        <a
          href="#main"
          className="sr-only z-[200] rounded bg-ink px-4 py-3 font-semibold text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Analytics />
        <IntroLoader />
        <SmoothScroll>
          <SiteHeader />
          {children}
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
