"use client";

import { useRef, useState } from "react";
import { flavors } from "@/data/flavors";
import { CanArt } from "@/components/art/CanArt";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { btn } from "@/components/ui/button";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useIdleReady } from "@/lib/use-idle";
import { applyTheme, restoreBaseTheme } from "@/lib/theme";
import { getLenis } from "@/components/providers/SmoothScroll";

/**
 * Pinned flavor tour. Each scroll step swaps the can, the giant title and the
 * whole page palette. With reduced motion it becomes a simple tabbed panel.
 */
export function FlavorsSection() {
  const root = useRef<HTMLElement>(null);
  const ready = useIdleReady();
  const stRef = useRef<ScrollTrigger | null>(null);
  const [index, setIndex] = useState(0);
  const [animated, setAnimated] = useState(false);
  const n = flavors.length;

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        setAnimated(true);
        const panels = gsap.utils.toArray<HTMLElement>("[data-flavor-panel]");
        const q = (i: number, sel: string) => panels[i].querySelectorAll(sel);

        // Initial state: only the first panel is in place.
        panels.forEach((_, i) => {
          if (i === 0) return;
          gsap.set(q(i, "[data-fp-can]"), { xPercent: 120, rotate: 35, autoAlpha: 0 });
          gsap.set(q(i, "[data-fp-title]"), { yPercent: 105 });
          gsap.set(q(i, "[data-fp-info]"), { y: 40, autoAlpha: 0 });
        });

        let current = 0;
        const HOLD = 0.35; // dwell on the last flavor before un-pinning
        const total = n - 1 + HOLD;
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${window.innerHeight * total * 1.1}`,
            pin: true,
            scrub: 0.8,
            snap: {
              snapTo: "labelsDirectional",
              inertia: false,
              duration: { min: 0.3, max: 0.8 },
              delay: 0.08,
              ease: "power2.inOut",
            },
            invalidateOnRefresh: true,
            onEnter: () => applyTheme(flavors[current].theme, 0.7),
            onEnterBack: () => applyTheme(flavors[current].theme, 0.7),
            onLeaveBack: () => restoreBaseTheme(0.9),
            onUpdate(self) {
              const i = gsap.utils.clamp(0, n - 1, Math.round(self.progress * total));
              if (i !== current) {
                current = i;
                setIndex(i);
                applyTheme(flavors[i].theme, 0.7);
              }
            },
          },
        });
        stRef.current = tl.scrollTrigger ?? null;

        // Hand the palette back only once the section has mostly scrolled
        // away, so the last flavor never shows on the base colours.
        const main = tl.scrollTrigger!;
        ScrollTrigger.create({
          start: () => main.end + window.innerHeight * 0.55,
          end: "max",
          invalidateOnRefresh: true,
          onEnter: () => restoreBaseTheme(0.9),
          onLeaveBack: () => applyTheme(flavors[current].theme, 0.7),
        });

        tl.addLabel("f0", 0);
        for (let i = 1; i < n; i++) {
          const at = i - 1;
          tl.addLabel(`f${i}`, i);
          tl.to(q(i - 1, "[data-fp-can]"), { xPercent: -130, rotate: -35, autoAlpha: 0 }, at)
            .to(q(i - 1, "[data-fp-title]"), { yPercent: -105 }, at)
            .to(q(i - 1, "[data-fp-info]"), { y: -40, autoAlpha: 0, duration: 0.5 }, at)
            .to(q(i, "[data-fp-can]"), { xPercent: 0, rotate: 0, autoAlpha: 1 }, at)
            .to(q(i, "[data-fp-title]"), { yPercent: 0 }, at)
            .to(q(i, "[data-fp-info]"), { y: 0, autoAlpha: 1, duration: 0.5 }, at + 0.5);
        }

        tl.to({}, { duration: HOLD }, n - 1);

        return () => {
          stRef.current = null;
          setAnimated(false);
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) {
      setIndex(i);
      return;
    }
    const total = n - 1 + 0.35;
    const y = st.start + ((st.end - st.start) * i) / total;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      ref={root}
      id="flavors"
      aria-labelledby="flavors-title"
      className="relative h-svh min-h-[560px] overflow-hidden bg-theme-bg text-theme-fg"
    >
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-4 pt-[calc(var(--header-h)+0.5rem)] md:px-8">
        <h2 id="flavors-title" className="text-xs font-bold uppercase tracking-[0.25em]">
          The flavors <span className="tabular-nums">({String(index + 1).padStart(2, "0")}/{String(n).padStart(2, "0")})</span>
        </h2>
        <div className="flex gap-2" role="tablist" aria-label="Choose a flavor">
          {flavors.map((f, i) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-controls={`flavor-panel-${f.id}`}
              onClick={() => goTo(i)}
              className="group flex h-8 min-w-6 items-center justify-center"
            >
              <span className="sr-only">{f.name}</span>
              <span
                aria-hidden="true"
                className={`block h-2.5 rounded-full bg-current transition-all duration-500 ${index === i ? "w-10" : "w-2.5 opacity-40 group-hover:opacity-80"}`}
              />
            </button>
          ))}
        </div>
      </div>

      {flavors.map((f, i) => {
        const isActive = index === i;
        return (
          <div
            key={f.id}
            id={`flavor-panel-${f.id}`}
            role="tabpanel"
            aria-label={f.name}
            data-flavor-panel
            className="absolute inset-0"
            style={!animated && !isActive ? { visibility: "hidden" } : undefined}
            aria-hidden={animated ? !isActive : undefined}
            inert={animated ? !isActive : undefined}
          >
            {/* Giant title */}
            <div className="absolute inset-x-0 top-[31%] -translate-y-1/2 overflow-hidden text-center md:top-1/2" aria-hidden="true">
              <p data-fp-title className="whitespace-nowrap font-display text-[21vw] leading-[0.85] md:text-[19vw]">
                {f.short}
              </p>
            </div>

            {/* Can */}
            <div data-fp-can className="absolute left-1/2 top-[57%] z-10 h-[30svh] w-[17svh] -translate-x-1/2 -translate-y-1/2 md:top-1/2 md:h-[64svh] md:w-[36svh] md:-translate-y-[46%]">
              <CanArt flavor={f.id} className="h-full w-full drop-shadow-[0_30px_35px_rgba(0,0,0,0.35)]" label={`${f.name} can`} />
            </div>

            {/* Info */}
            <div
              data-fp-info
              className="absolute inset-x-4 bottom-6 z-20 grid gap-4 md:inset-x-8 md:bottom-10 md:grid-cols-[minmax(0,26rem)_1fr_auto] md:items-end"
            >
              <div>
                <h3 className="font-display text-4xl leading-none md:text-6xl">{f.name}</h3>
                <p className="mt-2 text-base font-medium md:hidden">{f.tagline}</p>
                <p className="mt-2 hidden text-lg font-medium md:block">{f.description}</p>
              </div>
              <span />
              <div className="flex flex-col gap-3 md:items-end">
                <ul className="hidden flex-wrap gap-2 md:flex" aria-label={`${f.name} tasting notes`}>
                  {f.notes.map((note) => (
                    <li key={note} className="rounded-full border-2 border-current px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      {note}
                    </li>
                  ))}
                </ul>
                <TransitionLink href={`/products/${f.id}`} className={btn.primary} data-cursor="Taste">
                  Shop {f.name}
                </TransitionLink>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
