"use client";

import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Launches a small "sun" from an element to the header cart, then runs `done`. */
export function flyToCart(from: HTMLElement | null, color: string, done: () => void) {
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  if (!from || !target || prefersReducedMotion()) {
    done();
    return;
  }
  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const dot = document.createElement("div");
  dot.setAttribute("aria-hidden", "true");
  Object.assign(dot.style, {
    position: "fixed",
    left: `${a.left + a.width / 2 - 14}px`,
    top: `${a.top + a.height / 2 - 14}px`,
    width: "28px",
    height: "28px",
    borderRadius: "999px",
    background: color,
    border: "3px solid #0a0a0a",
    zIndex: "200",
    pointerEvents: "none",
  });
  document.body.appendChild(dot);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  gsap
    .timeline({
      onComplete: () => {
        dot.remove();
        done();
      },
    })
    .to(dot, { x: dx, duration: 0.8, ease: "power1.inOut" }, 0)
    .to(dot, { y: dy, duration: 0.8, ease: "back.in(1.6)" }, 0)
    .to(dot, { scale: 0.4, duration: 0.8, ease: "power2.in" }, 0);
}
