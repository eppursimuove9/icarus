"use client";

import { useRef, type ReactNode } from "react";
import { CanArt } from "@/components/art/CanArt";
import { PackArt, SachetArt } from "@/components/art/PackArt";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { useIdleReady } from "@/lib/use-idle";

type Card = {
  title: string;
  kicker: string;
  text: string;
  price: string;
  href: string;
  art: ReactNode;
  bg: string;
  fg: string;
};

const cards: Card[] = [
  {
    title: "250 ml can",
    kicker: "The classic",
    text: "Slim, cold, 80 mg of caffeine. In every flavor.",
    price: "From $10.99 / 4-pack",
    href: "/shop?format=can-250",
    art: <CanArt flavor="solar-mango" className="h-full w-auto" />,
    bg: "#FF7A00",
    fg: "#0A0A0A",
  },
  {
    title: "500 ml can",
    kicker: "Long haul",
    text: "Twice the can for long drives and longer shifts. 160 mg caffeine.",
    price: "From $14.99 / 4-pack",
    href: "/shop?format=can-500",
    art: <CanArt flavor="sky-rush" size="500" className="h-full w-auto" />,
    bg: "#2EC5FF",
    fg: "#0A0A0A",
  },
  {
    title: "Flight Sticks",
    kicker: "Zero sugar powder",
    text: "Tear, pour into 250 ml of water, shake. Built for carry-ons.",
    price: "From $14.99 / 10 sticks",
    href: "/shop?format=sachet",
    art: <SachetArt flavor="solar-mango" className="h-full w-auto" />,
    bg: "#FFC83D",
    fg: "#0A0A0A",
  },
  {
    title: "4-pack",
    kicker: "Try it",
    text: "The easy first flight. Pick any flavor and size.",
    price: "From $10.99",
    href: "/shop",
    art: <PackArt flavors={["wax-melt-cherry"]} pack={4} className="h-full w-auto" />,
    bg: "#FF2E63",
    fg: "#0A0A0A",
  },
  {
    title: "12-pack",
    kicker: "Best seller",
    text: "Fridge-sized. Save 9% versus three 4-packs.",
    price: "From $29.99",
    href: "/shop",
    art: <PackArt flavors={["zero-cloud"]} pack={12} className="h-full w-auto" />,
    bg: "#E9F1FF",
    fg: "#0B1A3A",
  },
  {
    title: "24-pack",
    kicker: "Best value",
    text: "Or get The Flight Pack: all four flavors in one box.",
    price: "From $54.99",
    href: "/products/the-flight-pack",
    art: <PackArt flavors={["solar-mango", "sky-rush", "wax-melt-cherry", "zero-cloud"]} pack={24} className="h-full w-auto" />,
    bg: "#0A0A0A",
    fg: "#FFF4E6",
  },
];

export function Formats() {
  const root = useRef<HTMLElement>(null);
  const ready = useIdleReady();
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-format-art]").forEach((art) => {
          gsap.fromTo(
            art,
            { rotate: -10, y: 30 },
            {
              rotate: 8,
              y: -30,
              ease: "none",
              scrollTrigger: {
                trigger: art,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} aria-labelledby="formats-title" className="relative overflow-hidden bg-theme-bg text-theme-fg md:h-svh">
      <div ref={track} className="flex h-full flex-col gap-8 px-4 pb-20 pt-6 md:w-max md:flex-row md:items-center md:gap-6 md:px-8 md:py-0">
        <div className="shrink-0 md:w-[34vw] md:pr-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em]">Formats &amp; packs</p>
          <SplitReveal as="h2" id="formats-title" className="mt-4 font-display text-huge">
            Choose your altitude.
          </SplitReveal>
          <p className="mt-6 max-w-md text-lg">
            Two can sizes, a powder for the road and packs from 4 to 24. Every flavor, every way you fly.
          </p>
        </div>
        <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:mx-0 md:overflow-visible md:px-0" aria-label="Formats and packs">
          {cards.map((c) => (
            <li key={c.title} className="w-[72vw] shrink-0 snap-center sm:w-[44vw] md:w-[26vw] md:min-w-[320px]">
              <TransitionLink
                href={c.href}
                data-cursor="Shop"
                className="group flex h-[28rem] flex-col justify-between overflow-hidden rounded-[2rem] p-6 md:h-[70svh] md:p-7"
                style={{ background: c.bg, color: c.fg }}
              >
                <div className="flex items-start justify-between text-xs font-bold uppercase tracking-[0.2em]">
                  <span>{c.kicker}</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">↗</span>
                </div>
                <div data-format-art className="mx-auto flex h-[45%] items-center justify-center transition-transform duration-700 ease-out-expo group-hover:scale-110">
                  {c.art}
                </div>
                <div>
                  <h3 className="font-display text-4xl leading-none md:text-5xl">{c.title}</h3>
                  <p className="mt-2 text-sm">{c.text}</p>
                  <p className="mt-4 text-sm font-bold uppercase tracking-wider">{c.price}</p>
                </div>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
