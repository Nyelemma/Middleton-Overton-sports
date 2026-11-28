"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, media } from "@toolkit/animations/gsap/gsap";
import { site } from "@/site";
import { Crest } from "../Crest";
import { Btn } from "../Btn";
import { PitchLines, PinIcon } from "../icons";
import { onIntroDone } from "../IntroLoader";

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(media.motionOK, () => {
        const el = root.current!;
        const lines = SplitText.create(el.querySelectorAll(".hero-line"), {
          type: "lines",
          mask: "lines",
          aria: "none",
        });
        gsap.set(lines.masks, { paddingBlock: "0.08em", marginBlock: "-0.08em" });
        const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out", duration: 1.3 } });
        tl.set(el.querySelectorAll("[data-tk-hide]"), { visibility: "visible" })
          .from(".hero-crest", { scale: 0.6, rotate: -25, opacity: 0, duration: 1.6 }, 0)
          .from(".hero-ring", { opacity: 0, scale: 0.85, duration: 1.8 }, 0.1)
          .from(lines.lines, { yPercent: 115, stagger: 0.09 }, 0.1)
          .from(".hero-fade", { y: 24, opacity: 0, stagger: 0.07, duration: 1 }, 0.55)
          .from(".hero-strip > *", { y: 18, opacity: 0, stagger: 0.06, duration: 1 }, 0.75);

        const off = onIntroDone(() => tl.play());

        // Scroll: crest drifts and the headline eases back as the hero leaves.
        gsap.to(".hero-crest-wrap", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-title", {
          yPercent: -10,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
        return () => {
          off();
          lines.revert();
        };
      });
      mm.add(media.reduced, () => {
        gsap.set(root.current!.querySelectorAll("[data-tk-hide]"), { visibility: "visible" });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[calc(var(--header-h)+2rem)]"
    >
      <div aria-hidden className="ambient-glow -z-10" />
      <PitchLines className="pitch-lines -z-10 h-full w-full" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-b from-transparent to-canvas"
      />

      <div className="container-x relative grid flex-1 items-center gap-10 pb-10 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-8">
          <p className="hero-fade eyebrow flex items-center gap-3 text-subtle" data-tk-hide="">
            <span className="live-dot" aria-hidden />
            <span>
              Mid Lancashire Football League <span className="text-ink/40">/</span> First Division
            </span>
          </p>
          <h1 id="hero-title" className="hero-title mt-6" data-tk-hide="">
            <span className="display block text-display-hero">
              <span className="hero-line block">Middleton</span>
              <span className="hero-line block">
                <span className="text-sky-bright">&amp;</span> Overton
              </span>
              <span className="hero-line block text-transparent [-webkit-text-stroke:1.5px_var(--color-ink)]">
                Sports FC
              </span>
            </span>
            <span className="hero-tagline hero-fade serif mt-5 block text-[clamp(1.5rem,3vw,2.4rem)] italic leading-tight text-ink/90">
              {site.tagline}
            </span>
          </h1>
          <p className="hero-fade mt-6 flex items-start gap-2.5 text-subtle" data-tk-hide="">
            <PinIcon className="mt-1 size-4 shrink-0 text-sky-bright" />
            <span>
              Middleton Park, Middleton Rd, Middleton, Morecambe{" "}
              <span className="whitespace-nowrap font-semibold text-ink">{site.ground.postcode}</span>
            </span>
          </p>
          <div className="hero-fade mt-9 flex flex-wrap gap-3" data-tk-hide="">
            <Btn href="/#league" variant="primary">
              View league, fixtures &amp; results
            </Btn>
            <Btn href={site.links.shop}>Club shop</Btn>
            <Btn href="/about.html">About the club</Btn>
            <Btn href="/history.html">Club history</Btn>
            <Btn href="/#contact">Get in touch</Btn>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-4 lg:justify-end">
          <div className="hero-crest-wrap relative grid aspect-square w-[min(62vw,22rem)] place-items-center lg:w-full lg:max-w-[26rem]">
            <svg
              aria-hidden
              viewBox="0 0 200 200"
              className="hero-ring absolute inset-0 h-full w-full text-ink/45 motion-safe:animate-[spin_40s_linear_infinite]"
              data-tk-hide=""
            >
              <defs>
                <path id="hero-ring-path" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
              </defs>
              {/* textLength = ring circumference (2π·92 ≈ 578) so the loop closes without overlap. */}
              <text className="eyebrow" fill="currentColor" style={{ fontSize: 7.4, letterSpacing: 0 }}>
                <textPath href="#hero-ring-path" textLength={576} lengthAdjust="spacing">
                  Middleton Park · Middleton · Morecambe · LA3 3LG · Middleton Park · Middleton · Morecambe · LA3 3LG ·
                </textPath>
              </text>
            </svg>
            <div aria-hidden className="absolute inset-[14%] rounded-full bg-claret/40 blur-3xl" />
            <div className="hero-crest relative w-[76%]" data-tk-hide="">
              <Crest
                size={512}
                priority
                alt=""
                className="h-auto w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-x relative pb-8">
        <dl className="hero-strip grid grid-cols-2 border-t border-line md:grid-cols-4">
          {[
            ["Home ground", "Middleton Park"],
            ["League", "Mid Lancashire Football League"],
            ["Division", "First Division"],
            ["Founded in its current form", "2004"],
          ].map(([k, v], i) => (
            <div
              key={k}
              data-tk-hide=""
              className={`py-5 pr-4 ${i % 2 ? "pl-4 md:pl-6" : "md:pl-6"} ${i === 0 ? "md:!pl-0" : ""} ${
                i > 0 ? "md:border-l md:border-line" : ""
              } ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}
            >
              <dt className="eyebrow text-subtle">{k}</dt>
              <dd className="display mt-2 text-[clamp(1.35rem,2.2vw,1.9rem)] leading-none">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
