"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { stockists } from "@/data/content";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { btn } from "@/components/ui/button";
import { gsap, useGSAP } from "@/lib/gsap";
import { useIdleReady } from "@/lib/use-idle";

/** Stockist list with a cursor-following image reveal on desktop. */
export function FindUs() {
  const root = useRef<HTMLElement>(null);
  const ready = useIdleReady();
  const float = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const el = float.current!;
        gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, rotate: -8 });
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const list = root.current!.querySelector<HTMLElement>("[data-stockists]")!;
        const move = (e: PointerEvent) => {
          const r = root.current!.getBoundingClientRect();
          xTo(e.clientX - r.left);
          yTo(e.clientY - r.top);
        };
        const enter = () => gsap.to(el, { scale: 1, rotate: 4, duration: 0.6, ease: "expo.out" });
        const leave = () => gsap.to(el, { scale: 0, rotate: -8, duration: 0.4 });
        list.addEventListener("pointermove", move);
        list.addEventListener("pointerenter", enter);
        list.addEventListener("pointerleave", leave);
        return () => {
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerenter", enter);
          list.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} id="find-us" aria-labelledby="findus-title" className="relative bg-theme-bg px-4 py-24 text-theme-fg md:px-8 md:py-36">
      <div
        ref={float}
        className="pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[4/5] w-72 overflow-hidden rounded-[1.5rem] shadow-2xl [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{ transform: "scale(0)" }}
        aria-hidden="true"
      >
        {stockists.map((s, i) => (
          <Image
            key={s.city}
            src={s.image}
            alt=""
            fill
            sizes="288px"
            className={`object-cover transition-opacity duration-300 ${hovered === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em]">Where to buy</p>
          <SplitReveal as="h2" id="findus-title" className="mt-4 font-display text-huge">
            Find us in the wild.
          </SplitReveal>
          <p className="mt-6 max-w-md text-lg">
            Cold fridges in six cities and counting. Or skip the trip: we ship anywhere in the continental US.
          </p>
          <TransitionLink href="/shop" className={`${btn.primary} mt-8`}>
            Order online
          </TransitionLink>
          <p className="mt-4 text-xs opacity-75">Sample stockists for a fictional brand.</p>
        </div>

        <ul data-stockists className="border-t-2 border-current">
          {stockists.map((s, i) => {
            const open = openIdx === i;
            return (
              <li key={s.city} className="border-b-2 border-current" onPointerEnter={() => setHovered(i)}>
                <h3>
                  <button
                    type="button"
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={open}
                    aria-controls={`stockist-${i}`}
                    onClick={() => setOpenIdx(open ? null : i)}
                  >
                    <span className="font-display text-5xl leading-none transition-transform duration-500 ease-out-expo group-hover:translate-x-3 md:text-7xl">
                      {s.city}
                    </span>
                    <span className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider">
                      <span className="hidden sm:inline">
                        {s.region} · {s.spots.length} spots
                      </span>
                      <span className={`grid h-10 w-10 place-items-center rounded-full border-2 border-current text-xl transition-transform duration-500 ${open ? "rotate-45" : ""}`} aria-hidden="true">
                        +
                      </span>
                    </span>
                  </button>
                </h3>
                <div
                  id={`stockist-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <ul className="overflow-hidden" inert={!open}>
                    {s.spots.map((spot) => (
                      <li key={spot} className="pb-3 text-lg">
                        <span aria-hidden="true">→ </span>
                        {spot}
                      </li>
                    ))}
                    <li className="pb-5" />
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
