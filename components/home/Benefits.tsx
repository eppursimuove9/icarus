"use client";

import { useRef } from "react";
import { benefits } from "@/data/content";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { useIdleReady } from "@/lib/use-idle";
import { site } from "@/lib/site";

export function Benefits() {
  const root = useRef<HTMLElement>(null);
  const ready = useIdleReady();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-count-to]").forEach((el) => {
          const to = Number(el.dataset.countTo);
          const obj = { v: 0 };
          el.textContent = "0";
          gsap.to(obj, {
            v: to,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(obj.v));
            },
          });
        });
        gsap.from("[data-benefit]", {
          y: 80,
          autoAlpha: 0,
          rotate: (i) => (i % 2 ? 3 : -3),
          stagger: 0.1,
          duration: 1.2,
          scrollTrigger: { trigger: "[data-benefits-grid]", start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} aria-labelledby="benefits-title" className="bg-theme-bg px-4 py-24 text-theme-fg md:px-8 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <p className="text-xs font-bold uppercase tracking-[0.25em]">What&apos;s inside</p>
        <SplitReveal as="h2" id="benefits-title" className="mt-4 max-w-5xl font-display text-huge">
          Big energy. Nothing hidden on the label.
        </SplitReveal>

        <div data-benefits-grid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <article
              key={b.title}
              data-benefit
              className="flex flex-col justify-between gap-10 rounded-[2rem] bg-theme-fg p-7 text-theme-bg md:min-h-[22rem]"
            >
              <p className="font-display leading-none" aria-label={`${b.stat} ${b.unit}`}>
                <span data-count-to={b.stat} className="text-[7rem] tabular-nums md:text-[8rem]" aria-hidden="true">
                  {b.stat}
                </span>
                <span className="ml-1 text-5xl" aria-hidden="true">{b.unit}</span>
              </p>
              <div>
                <h3 className="font-display text-3xl leading-none">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-85">{b.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr]">
          <p className="rounded-[2rem] border-2 border-current p-7 text-lg leading-relaxed">
            <strong>Ingredients, in plain English:</strong> carbonated water, cane sugar (or erythritol in Zero editions),
            citric acid, taurine, natural fruit flavors, caffeine from green coffee beans, colors from plants and
            vitamins B3, B6 and B12. No health promises, no mystery blends. Just a very good can.
          </p>
          <aside
            aria-label="Caffeine warning"
            className="flex items-start gap-4 rounded-[2rem] border-2 border-dashed border-current p-7 text-sm leading-relaxed"
          >
            <span className="font-display text-4xl leading-none" aria-hidden="true">!</span>
            <p>{site.caffeineWarning}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
