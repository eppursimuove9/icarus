"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { markIntro, PRELOADER_KEY } from "@/lib/intro";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * First-visit preloader: a counter climbs to 100 while a sun rises, then the
 * sun floods the screen and the panel lifts off. Shown once per session.
 * Server-rendered so there is no flash; an inline script in <head> hides it
 * for return visits, and CSS hides it under prefers-reduced-motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  // Only the home page gets the preloader (entering on any other URL stays instant).
  const pathname = usePathname();
  const [enabled] = useState(pathname === "/");

  useGSAP(() => {
    const el = root.current;
    if (!el) {
      markIntro("skipped");
      return;
    }
    const already = document.documentElement.classList.contains("preloaded");
    if (already || prefersReducedMotion() || getComputedStyle(el).display === "none") {
      el.style.display = "none";
      markIntro("skipped");
      return;
    }
    window.__icarusIntro = "pending";
    document.documentElement.style.overflow = "hidden";
    const counter = el.querySelector<HTMLElement>("[data-count]")!;
    const sun = el.querySelector<HTMLElement>("[data-sun]")!;
    const bar = el.querySelector<HTMLElement>("[data-bar]")!;
    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const state = { v: 0 };

    const tl = gsap.timeline({
      onComplete() {
        try {
          sessionStorage.setItem(PRELOADER_KEY, "1");
        } catch {}
        document.documentElement.style.overflow = "";
        el.style.display = "none";
      },
    });
    tl.from(words, { yPercent: 110, duration: 0.8, stagger: 0.06, ease: "expo.out" })
      .to(
        state,
        {
          v: 100,
          duration: 1.1,
          ease: "power2.inOut",
          onUpdate() {
            const n = Math.round(state.v);
            counter.textContent = String(n).padStart(3, "0");
            bar.style.transform = `scaleX(${state.v / 100})`;
          },
        },
        0.1,
      )
      .fromTo(sun, { yPercent: 60, scale: 0.4 }, { yPercent: 0, scale: 1, duration: 1.1, ease: "power2.inOut" }, 0.1)
      .addLabel("burst")
      .to(sun, { scale: 14, duration: 0.7, ease: "expo.in" }, "burst")
      .to([counter, words, bar], { autoAlpha: 0, duration: 0.3 }, "burst")
      .call(() => markIntro("played"), [], "burst+=0.5")
      .to(el, { yPercent: -100, duration: 0.8, ease: "expo.inOut" }, "burst+=0.55");
    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  });

  if (!enabled) return null;

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[110] flex flex-col justify-between overflow-hidden bg-[#FF7A00] p-5 text-ink md:p-8"
      aria-hidden="true"
    >
      <div className="flex items-start justify-between text-xs font-bold uppercase tracking-[0.25em]">
        <span className="overflow-hidden"><span data-word className="inline-block">Icarus energy</span></span>
        <span className="overflow-hidden"><span data-word className="inline-block">Fly higher · Burn brighter</span></span>
      </div>
      <div
        data-sun
        className="pointer-events-none absolute left-1/2 top-1/2 -ml-[22vmin] -mt-[22vmin] h-[44vmin] w-[44vmin] rounded-full bg-sun"
      />
      <div className="relative flex items-end justify-between">
        <span data-count className="font-display text-mega tabular-nums leading-none">
          000
        </span>
        <span className="overflow-hidden pb-4 text-right text-xs font-bold uppercase tracking-[0.25em]">
          <span data-word className="inline-block">Preparing for take-off</span>
        </span>
      </div>
      <div className="relative h-1 w-full bg-ink/20">
        <div data-bar className="h-full w-full origin-left scale-x-0 bg-ink" />
      </div>
    </div>
  );
}
