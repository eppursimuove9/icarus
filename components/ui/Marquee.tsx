"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useIdleReady } from "@/lib/use-idle";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds per loop at rest */
  speed?: number;
  reverse?: boolean;
  /** Pause while hovered (for readable content like reviews) */
  pauseOnHover?: boolean;
  label?: string;
};

/**
 * Infinite marquee whose speed and direction react to scroll velocity.
 * Content is rendered twice; the copy is hidden from assistive tech.
 */
export function Marquee({ children, className, speed = 30, reverse = false, pauseOnHover = false, label }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const ready = useIdleReady();
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          track.current,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: speed, ease: "none", repeat: -1 },
        );
        let base = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate(self) {
            const v = gsap.utils.clamp(-4, 4, self.getVelocity() / 400);
            const sign = self.direction === 1 ? 1 : -1;
            gsap.to(tween, {
              timeScale: (base + Math.abs(v)) * sign,
              duration: 0.25,
              overwrite: true,
              onComplete: () => {
                gsap.to(tween, { timeScale: base * sign, duration: 0.8, ease: "power2.out" });
              },
            });
          },
        });
        const el = root.current;
        const pause = () => { base = 0.0001; gsap.to(tween, { timeScale: 0, duration: 0.4 }); };
        const resume = () => { base = 1; gsap.to(tween, { timeScale: 1, duration: 0.4 }); };
        if (pauseOnHover && el) {
          el.addEventListener("pointerenter", pause);
          el.addEventListener("pointerleave", resume);
          el.addEventListener("focusin", pause);
          el.addEventListener("focusout", resume);
        }
        return () => {
          st.kill();
          tween.kill();
          if (pauseOnHover && el) {
            el.removeEventListener("pointerenter", pause);
            el.removeEventListener("pointerleave", resume);
            el.removeEventListener("focusin", pause);
            el.removeEventListener("focusout", resume);
          }
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <div ref={root} className={`overflow-hidden ${className ?? ""}`} aria-label={label} role={label ? "region" : undefined}>
      <div ref={track} className="flex w-max will-change-transform">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
