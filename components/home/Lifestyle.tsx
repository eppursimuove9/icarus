"use client";

import { useRef } from "react";
import Image from "next/image";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { btn } from "@/components/ui/button";
import { gsap, useGSAP } from "@/lib/gsap";
import { useIdleReady } from "@/lib/use-idle";

const shots = [
  { src: "/images/lifestyle/surf.jpg", alt: "Surfer crouched inside a turquoise barrel wave", caption: "The dawn session", className: "md:col-span-7 aspect-[4/3]" },
  { src: "/images/lifestyle/climb.jpg", alt: "Climber hanging from a limestone overhang above the sea", caption: "The long climb", className: "md:col-span-5 md:mt-40 aspect-[3/4]" },
  { src: "/images/lifestyle/skate.jpg", alt: "Skateboard tail popping off a ramp at sunset", caption: "The golden hour", className: "md:col-span-5 md:-mt-24 aspect-[3/4]" },
  { src: "/images/lifestyle/above-clouds.jpg", alt: "Mountain peaks breaking through a sea of clouds at dusk", caption: "Above the clouds", className: "md:col-span-7 aspect-[4/3]" },
];

export function Lifestyle() {
  const root = useRef<HTMLElement>(null);
  const ready = useIdleReady();
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -12, scale: 1.18 },
            {
              yPercent: 12,
              scale: 1.18,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((shot) => {
          gsap.from(shot, {
            clipPath: "inset(18% 12% 18% 12% round 2rem)",
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: shot, start: "top 85%", once: true },
          });
        });
        gsap.to("[data-feather]", {
          yPercent: (i) => -80 - i * 60,
          rotate: (i) => (i % 2 ? 40 : -30),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} aria-labelledby="lifestyle-title" className="relative overflow-hidden bg-theme-fg px-4 py-24 text-theme-bg md:px-8 md:py-36">
      {/* drifting feathers */}
      {[12, 48, 82].map((left, i) => (
        <svg
          key={left}
          data-feather
          viewBox="0 0 40 120"
          className="pointer-events-none absolute w-10 opacity-60 md:w-16"
          style={{ left: `${left}%`, top: `${30 + i * 22}%` }}
          aria-hidden="true"
        >
          <path d="M20 2 C34 30 34 80 20 118 C6 80 6 30 20 2 Z" fill="currentColor" />
          <path d="M20 10 V116" stroke="var(--theme-fg)" strokeWidth="2" />
        </svg>
      ))}

      <div className="relative mx-auto max-w-[1600px]">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <SplitReveal as="h2" id="lifestyle-title" className="font-display text-huge">
            Made for people who go higher.
          </SplitReveal>
          <div className="md:justify-self-end md:text-right">
            <p className="max-w-md text-lg md:ml-auto">
              The early climb, the late shift, the long drive home. Icarus is for the moments you decide to go a little further.
            </p>
            <TransitionLink href="/about" className={`${btn.outline} mt-6`}>
              Read our story
            </TransitionLink>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-8">
          {shots.map((s) => (
            <figure key={s.src} data-shot className={`relative overflow-hidden rounded-[2rem] ${s.className}`}>
              <Image
                data-parallax-img
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-cream px-4 py-2 text-xs font-bold uppercase tracking-wider text-ink">
                {s.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
