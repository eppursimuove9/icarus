"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { flavors, type FlavorId } from "@/data/flavors";
import { CanArt } from "@/components/art/CanArt";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { Magnetic } from "@/components/ui/Magnetic";
import { btn } from "@/components/ui/button";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { setBaseTheme } from "@/lib/theme";
import { onIntroDone } from "@/lib/intro";
import { prefersReducedMotion } from "@/lib/motion";

const Can3D = dynamic(() => import("@/components/three/Can3D"), { ssr: false });

function canUse3D() {
  if (prefersReducedMotion()) return false;
  if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const RING_TEXT = "FLY HIGHER • BURN BRIGHTER • 80 MG CAFFEINE • REAL FRUIT • ";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const svgCan = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [flavor, setFlavor] = useState<FlavorId>("solar-mango");
  const [load3D, setLoad3D] = useState(false);
  const [ready3D, setReady3D] = useState(false);
  const active = flavors.find((f) => f.id === flavor)!;

  // Lazy-load the WebGL can after the page is idle (desktop only).
  useEffect(() => {
    if (!canUse3D()) return;
    let idleId = 0;
    const start = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 600));
      idleId = ric(() => setLoad3D(true)) as number;
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.cancelIdleCallback?.(idleId);
    };
  }, []);

  const onReady = useCallback(() => setReady3D(true), []);

  useGSAP(
    () => {
      if (!ready3D) return;
      gsap.to(svgCan.current, { autoAlpha: 0, scale: 0.9, duration: 0.6 });
      gsap.fromTo("[data-can3d]", { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: "expo.out" });
    },
    { scope: root, dependencies: [ready3D] },
  );

  // Intro (after preloader) + scroll choreography.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ paused: true });
        intro
          .from("[data-hero-sun]", { scale: 0.2, duration: 1.6, ease: "expo.out" })
          .from("[data-hero-char]", { yPercent: 110, duration: 1.2, stagger: 0.03, ease: "expo.out" }, 0.05)
          .from("[data-hero-can]", { yPercent: 40, rotate: 18, autoAlpha: 0, duration: 1.4, ease: "expo.out" }, 0.15)
          .from("[data-hero-ui]", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.5);

        const off = onIntroDone((played) => {
          if (played) intro.play();
          else intro.progress(1);
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
            onUpdate: (self) => {
              progress.current = self.progress;
            },
          },
        });
        tl.to("[data-hero-line='1']", { xPercent: -18, ease: "none" }, 0)
          .to("[data-hero-line='2']", { xPercent: 18, ease: "none" }, 0)
          .to("[data-hero-can]", { yPercent: 18, scale: 0.85, rotate: 12, ease: "none" }, 0)
          .to("[data-hero-sun]", { scale: 1.5, ease: "none" }, 0)
          .to("[data-hero-ring]", { rotate: 120, ease: "none" }, 0);

        return () => {
          off();
          intro.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const choose = (id: FlavorId) => {
    if (id === flavor) return;
    const next = flavors.find((f) => f.id === id)!;
    setFlavor(id);
    setBaseTheme(next.theme, 0.9);
    if (!ready3D && svgCan.current && !prefersReducedMotion()) {
      gsap.fromTo(
        svgCan.current,
        { rotateY: 0 },
        { rotateY: 360, duration: 1, ease: "expo.inOut", transformPerspective: 800 },
      );
    }
    ScrollTrigger.refresh();
  };

  const charSpans = (text: string) =>
    text.split("").map((ch, i) => (
      <span key={i} data-hero-char className="inline-block whitespace-pre">
        {ch}
      </span>
    ));

  return (
    <section
      ref={root}
      className="grain relative isolate flex min-h-svh flex-col overflow-hidden bg-theme-bg pt-[var(--header-h)] text-theme-fg"
      aria-labelledby="hero-title"
    >
      {/* Sun + typographic ring */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <div
          data-hero-sun
          className="h-[78vmin] w-[78vmin] rounded-full md:h-[70vmin] md:w-[70vmin]"
          style={{ background: "var(--theme-accent)" }}
        />
        <div data-hero-ring className="absolute inset-[-7vmin]">
          <svg viewBox="0 0 400 400" className="animate-spin-slow h-full w-full">
            <defs>
              <path id="hero-ring" d="M200,200 m-180,0 a180,180 0 1,1 360,0 a180,180 0 1,1 -360,0" />
            </defs>
            <text fontSize="15.5" fill="currentColor" style={{ fontFamily: "var(--font-display)", letterSpacing: "3px" }}>
              <textPath href="#hero-ring">{RING_TEXT + RING_TEXT}</textPath>
            </text>
          </svg>
        </div>
      </div>

      <h1 id="hero-title" className="sr-only">
        Icarus energy drink: fly higher, burn brighter.
      </h1>

      <div className="relative flex flex-1 flex-col justify-between gap-[44svh] px-4 md:gap-0 md:px-8" aria-hidden="true">
        <p data-hero-line="1" className="pt-2 font-display text-[16vw] leading-[0.82] md:pt-0 md:text-[15vw]">
          <span className="block overflow-hidden">{charSpans("Fly higher")}</span>
        </p>
        <p data-hero-line="2" className="relative z-20 text-right font-display text-[16vw] leading-[0.82] md:text-[15vw]">
          <span className="block overflow-hidden">{charSpans("Burn brighter")}</span>
        </p>
      </div>

      {/* The can */}
      <div
        data-hero-can
        className="pointer-events-none absolute left-1/2 top-[42%] z-10 h-[40svh] w-[23svh] -translate-x-1/2 -translate-y-1/2 md:top-[52%] md:h-[66svh] md:w-[38svh]"
      >
        <div ref={svgCan} className="h-full w-full [transform-style:preserve-3d]">
          <div className="animate-float h-full w-full drop-shadow-[0_40px_40px_rgba(0,0,0,0.35)]">
            <CanArt flavor={flavor} className="h-full w-full" label={`${active.name} can`} />
          </div>
        </div>
        {load3D && (
          <div data-can3d className="invisible absolute -inset-x-[60%] -inset-y-[15%]">
            <Can3D flavor={flavor} progress={progress} onReady={onReady} className="h-full w-full" />
          </div>
        )}
      </div>

      {/* Bottom UI */}
      <div className="relative z-20 grid gap-6 px-4 pb-6 pt-4 md:grid-cols-[1fr_auto_1fr] md:items-end md:px-8 md:pb-8">
        <div data-hero-ui className="max-w-sm">
          <p className="hidden text-base font-medium leading-snug sm:block md:text-lg">
            Real fruit, 80 mg of caffeine and a can that looks like summer. {active.name}: {active.tagline.toLowerCase()}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Magnetic>
              <TransitionLink href="/shop" className={btn.primary} data-cursor="Shop">
                Shop Icarus
              </TransitionLink>
            </Magnetic>
          </div>
        </div>

        <fieldset data-hero-ui className="justify-self-center">
          <legend className="sr-only">
            Pick your flavor
          </legend>
          <div className="flex gap-2 rounded-full bg-theme-fg/10 p-1.5 backdrop-blur">
            {flavors.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => choose(f.id)}
                aria-pressed={flavor === f.id}
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  flavor === f.id ? "bg-theme-fg text-theme-bg" : "hover:bg-theme-fg/10"
                }`}
              >
                <span className="h-4 w-4 rounded-full border-2 border-current" style={{ background: f.theme.bg }} aria-hidden="true" />
                <span className={flavor === f.id ? "" : "sr-only sm:not-sr-only"}>{f.short}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div data-hero-ui className="hidden justify-self-end text-right text-xs font-bold uppercase tracking-[0.25em] md:block">
          <p>Scroll to take off</p>
          <p className="mt-1 text-2xl" aria-hidden="true">↓</p>
        </div>
      </div>
    </section>
  );
}
