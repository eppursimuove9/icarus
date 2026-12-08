"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Melting sun "0" with drips and drifting feathers for the 404 page. */
export function NotFoundScene() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-digit]", { yPercent: 120, duration: 1.4, stagger: 0.12, ease: "expo.out" });
        gsap.utils.toArray<SVGElement>("[data-drip]").forEach((d, i) => {
          gsap.fromTo(
            d,
            { scaleY: 0.2 },
            { scaleY: 1, duration: 2.4 + i * 0.4, ease: "sine.inOut", repeat: -1, yoyo: true, transformOrigin: "50% 0%", delay: i * 0.3 },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-fall]").forEach((f, i) => {
          gsap.fromTo(
            f,
            { y: -120, x: 0, rotate: gsap.utils.random(-40, 40) },
            {
              y: () => window.innerHeight + 200,
              x: () => gsap.utils.random(-140, 140),
              rotate: () => gsap.utils.random(-260, 260),
              duration: gsap.utils.random(6, 10),
              ease: "none",
              repeat: -1,
              delay: i * 0.9,
            },
          );
        });
        gsap.to("[data-sun404]", { rotate: 360, duration: 60, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {[8, 22, 40, 61, 77, 90].map((left) => (
        <svg key={left} data-fall viewBox="0 0 40 120" className="absolute top-0 w-8 text-cream opacity-80 md:w-12" style={{ left: `${left}%` }}>
          <path d="M20 2 C34 30 34 80 20 118 C6 80 6 30 20 2 Z" fill="currentColor" />
          <path d="M20 10 V116" stroke="#0a0a0a" strokeWidth="2" />
        </svg>
      ))}
    </div>
  );
}

export function MeltingZero() {
  return (
    <svg viewBox="0 0 200 260" className="inline-block h-[0.82em] w-auto align-baseline" aria-hidden="true">
      <g data-sun404>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="96" y="4" width="8" height="22" rx="4" fill="#FFC83D" transform={`rotate(${i * 30} 100 100)`} />
        ))}
      </g>
      <circle cx="100" cy="100" r="66" fill="#FF7A00" />
      {[
        [62, 60],
        [92, 110],
        [124, 80],
        [146, 45],
      ].map(([x, h], i) => (
        <rect key={i} data-drip x={x - 7} y={140} width="14" height={h} rx="7" fill="#FF7A00" />
      ))}
    </svg>
  );
}
