"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useNearViewport } from "@/lib/use-idle";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** "lines" slides masked lines up; "chars" staggers letters */
  type?: "lines" | "chars";
  delay?: number;
  /** Play on mount instead of on scroll */
  immediate?: boolean;
  id?: string;
};

/** Masked text reveal (SplitText). Text stays readable to screen readers. */
export function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  type = "lines",
  delay = 0,
  immediate = false,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const near = useNearViewport(ref, "200px");
  const go = immediate || near;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !go) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, {
          type: type === "chars" ? "lines,chars" : "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            const targets = type === "chars" ? self.chars : self.lines;
            return gsap.from(targets, {
              yPercent: 115,
              rotate: type === "chars" ? 6 : 2,
              duration: type === "chars" ? 1 : 1.2,
              stagger: type === "chars" ? 0.025 : 0.09,
              ease: "expo.out",
              delay,
              scrollTrigger: immediate
                ? undefined
                : { trigger: el, start: "top 88%", once: true },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [go] },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
