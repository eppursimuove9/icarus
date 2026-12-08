"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useIdleReady } from "@/lib/use-idle";

const chapters = [
  {
    n: "I",
    title: "The wings",
    text: "Daedalus, the greatest inventor of Crete, built two pairs of wings from feathers and wax so he and his son Icarus could escape King Minos. He gave his son one rule: don't fly too low, where the sea spray would soak the feathers, and don't fly too high, where the sun would melt the wax.",
  },
  {
    n: "II",
    title: "The climb",
    text: "Icarus felt the wind lift him and did what anyone would do. He flew higher. The sun softened the wax, the feathers came loose one by one, and he fell into the sea that still carries his name: the Icarian Sea, off the island of Ikaria.",
  },
  {
    n: "III",
    title: "The rewrite",
    text: "For three thousand years the story has been a warning. We read it as an invitation with a footnote. Go higher than you thought you could, and know exactly what you're carrying. Audacity, with the label on.",
  },
  {
    n: "IV",
    title: "The drink",
    text: "So we made a drink with that ending. Loud flavors built on real fruit, cans that look like summer, and caffeine you never have to guess: 80 mg per 250 ml, printed big. No miracle promises. Just a very good reason to take off.",
  },
];

/** Sticky illustrated scene that plays the myth as you scroll the chapters. */
export function MythStory() {
  const root = useRef<HTMLElement>(null);
  const ready = useIdleReady();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-chapters]",
            start: "top 60%",
            end: "bottom 70%",
            scrub: 0.8,
          },
        });
        // I: climb
        tl.fromTo("[data-flyer]", { y: 210, rotate: -6 }, { y: 40, rotate: 4, duration: 1 })
          .to("[data-wing='l']", { rotate: -22, duration: 0.25, yoyo: true, repeat: 3, transformOrigin: "100% 50%" }, 0)
          .to("[data-wing='r']", { rotate: 22, duration: 0.25, yoyo: true, repeat: 3, transformOrigin: "0% 50%" }, 0)
          // II: too close to the sun
          .to("[data-flyer]", { y: -40, duration: 0.6 })
          .to("[data-sun]", { scale: 1.35, fill: "#FF2E63", duration: 0.6, transformOrigin: "50% 50%" }, "<")
          .to("[data-feather]", {
            y: () => gsap.utils.random(220, 360),
            x: () => gsap.utils.random(-120, 120),
            rotate: () => gsap.utils.random(-220, 220),
            opacity: 0.85,
            duration: 1,
            stagger: 0.04,
          })
          .to("[data-flyer]", { y: 250, rotate: 30, duration: 0.8 }, "<")
          // III + IV: a better ending
          .to("[data-sun]", { scale: 1, fill: "#FFC83D", duration: 0.6 })
          .to("[data-feather]", { opacity: 0, duration: 0.3 }, "<")
          .to("[data-flyer]", { y: 90, rotate: -4, duration: 1 })
          .fromTo("[data-limit]", { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, transformOrigin: "0% 50%", duration: 0.5 }, "<+0.3");
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} aria-labelledby="myth-title" className="px-4 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-2">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:h-[calc(100svh-var(--header-h)-4rem)] lg:self-start">
          <div className="relative h-[60svh] overflow-hidden rounded-[2rem] bg-theme-fg lg:h-full" aria-hidden="true">
            <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="myth-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FF7A00" />
                  <stop offset="0.6" stopColor="#FFB347" />
                  <stop offset="1" stopColor="#2EC5FF" />
                </linearGradient>
              </defs>
              <rect width="400" height="500" fill="url(#myth-sky)" />
              <g transform="translate(200 90)">
                {Array.from({ length: 16 }, (_, i) => (
                  <rect key={i} x="-3" y="-92" width="6" height="22" rx="3" fill="#FFF4E6" transform={`rotate(${i * 22.5})`} />
                ))}
                <circle data-sun r="58" fill="#FFC83D" />
              </g>
              {/* safe-altitude line */}
              <g data-limit opacity="0">
                <line x1="24" y1="170" x2="376" y2="170" stroke="#0A0A0A" strokeWidth="2" strokeDasharray="8 6" />
                <text x="30" y="160" fontSize="13" fontWeight="700" fill="#0A0A0A" style={{ fontFamily: "var(--font-sans)", letterSpacing: "1.5px" }}>
                  80 MG · KNOW YOUR LIMITS
                </text>
              </g>
              {/* the flyer: a can with wings */}
              <g data-flyer transform="translate(0 210)">
                <g transform="translate(200 200)">
                  <g data-wing="l">
                    {Array.from({ length: 5 }, (_, i) => (
                      <path key={i} data-feather d={`M-14 ${-6 + i * 5} Q-60 ${-30 + i * 10} ${-96 + i * 8} ${-4 + i * 9} Q-60 ${-4 + i * 12} -14 ${2 + i * 5} Z`} fill="#FFF4E6" stroke="#0A0A0A" strokeWidth="2" />
                    ))}
                  </g>
                  <g data-wing="r">
                    {Array.from({ length: 5 }, (_, i) => (
                      <path key={i} data-feather d={`M14 ${-6 + i * 5} Q60 ${-30 + i * 10} ${96 - i * 8} ${-4 + i * 9} Q60 ${-4 + i * 12} 14 ${2 + i * 5} Z`} fill="#FFF4E6" stroke="#0A0A0A" strokeWidth="2" />
                    ))}
                  </g>
                  <rect x="-16" y="-34" width="32" height="70" rx="6" fill="#FF7A00" stroke="#0A0A0A" strokeWidth="2.5" />
                  <circle cx="0" cy="-8" r="10" fill="#FFC83D" />
                  <rect x="-16" y="12" width="32" height="12" fill="#B93A00" />
                  <ellipse cx="0" cy="-34" rx="16" ry="4" fill="#d9d9d9" stroke="#0A0A0A" strokeWidth="2" />
                </g>
              </g>
              {/* sea */}
              <path d="M0 440 Q50 425 100 440 T200 440 T300 440 T400 440 V500 H0 Z" fill="#0B5E8E" />
              <path d="M0 460 Q50 445 100 460 T200 460 T300 460 T400 460 V500 H0 Z" fill="#2EC5FF" opacity=".8" />
            </svg>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em]">The myth</p>
          <h2 id="myth-title" className="mt-4 font-display text-huge">
            Every brand has an origin story. Ours is 3,000 years old.
          </h2>
          <ol data-chapters className="mt-16 space-y-[30svh] pb-[10svh]">
            {chapters.map((c) => (
              <li key={c.n} className="max-w-xl">
                <p className="font-display text-7xl leading-none text-theme-accent" aria-hidden="true">{c.n}</p>
                <h3 className="mt-2 font-display text-big">{c.title}</h3>
                <p className="mt-4 text-lg leading-relaxed md:text-xl">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
