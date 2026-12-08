"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Flavor-colored cursor follower. The native cursor stays visible (for
 * accessibility); this blob adds feedback and labels like "View" on cards.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = dot.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      let visible = false;
      let mode = "";

      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        if (!visible) {
          visible = true;
          gsap.to(el, { scale: 1, duration: 0.4 });
        }
        const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
          "[data-cursor], a, button, [role='button'], input, select, textarea, label",
        );
        const label = target?.dataset.cursor ?? "";
        const next = target ? (label ? "label" : "hover") : "";
        if (next === mode && labelRef.current?.textContent === label) return;
        mode = next;
        if (labelRef.current) labelRef.current.textContent = label;
        gsap.to(el, {
          width: next === "label" ? 96 : next === "hover" ? 56 : 16,
          height: next === "label" ? 96 : next === "hover" ? 56 : 16,
          opacity: next === "hover" ? 0.35 : 1,
          duration: 0.4,
          ease: "expo.out",
        });
      };
      const leave = () => {
        visible = false;
        gsap.to(el, { scale: 0, duration: 0.3 });
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  });

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden items-center justify-center rounded-full [@media(hover:hover)_and_(pointer:fine)]:flex"
      style={{
        width: 16,
        height: 16,
        background: "var(--theme-accent)",
        mixBlendMode: "normal",
        transform: "scale(0)",
      }}
    >
      <span
        ref={labelRef}
        className="text-[11px] font-bold uppercase tracking-widest"
        style={{ color: "var(--theme-fg)" }}
      />
    </div>
  );
}
