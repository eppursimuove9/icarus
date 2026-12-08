"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useNearViewport } from "@/lib/use-idle";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Animate direct children with a stagger instead of the wrapper */
  stagger?: number;
  y?: number;
  delay?: number;
};

/** Fade + rise on scroll into view. */
export function Reveal({ as: Tag = "div", children, className, stagger, y = 48, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const near = useNearViewport(ref, "200px");
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !near) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger ? Array.from(el.children) : el;
        gsap.from(targets, {
          y,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: stagger ?? 0,
          delay,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [near] },
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
