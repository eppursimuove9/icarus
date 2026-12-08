"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

type Ctx = { navigate: (href: string) => void };
const TransitionContext = createContext<Ctx | null>(null);

export function useTransitionNavigate() {
  return useContext(TransitionContext);
}

/**
 * Curtain page transitions: a panel in the current flavor color sweeps up,
 * the route changes underneath, then the panel exits through the top.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pending = useRef<string | null>(null);
  const fallback = useRef<number | undefined>(undefined);

  const reveal = useCallback(() => {
    const el = curtainRef.current;
    if (!el) return;
    window.clearTimeout(fallback.current);
    gsap
      .timeline({
        onComplete: () => {
          busy.current = false;
          gsap.set(el, { yPercent: 100, visibility: "hidden" });
        },
      })
      .to(el, { yPercent: -100, duration: 0.8, ease: "expo.inOut", delay: 0.05 })
      .fromTo(
        el.querySelector("[data-curtain-word]"),
        { yPercent: 0 },
        { yPercent: -60, duration: 0.8, ease: "expo.inOut" },
        "<",
      );
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const el = curtainRef.current;
      if (!el || busy.current || prefersReducedMotion()) {
        router.push(href);
        return;
      }
      busy.current = true;
      pending.current = new URL(href, window.location.href).pathname;
      gsap.set(el, { visibility: "visible", yPercent: 100 });
      gsap
        .timeline({
          onComplete: () => {
            router.push(href);
            // Safety net in case the route resolves to the same pathname.
            fallback.current = window.setTimeout(reveal, 1500);
          },
        })
        .to(el, { yPercent: 0, duration: 0.65, ease: "expo.inOut" })
        .fromTo(
          el.querySelector("[data-curtain-word]"),
          { yPercent: 60 },
          { yPercent: 0, duration: 0.65, ease: "expo.inOut" },
          "<",
        );
    },
    [router, reveal],
  );

  useEffect(() => {
    if (busy.current && pending.current === pathname) {
      pending.current = null;
      // Let the new route paint before lifting the curtain.
      requestAnimationFrame(() => requestAnimationFrame(reveal));
    }
  }, [pathname, reveal]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center overflow-hidden"
        style={{
          visibility: "hidden",
          transform: "translateY(100%)",
          background: "var(--theme-fg)",
          color: "var(--theme-bg)",
        }}
      >
        <span data-curtain-word className="font-display text-giant">
          Icarus
        </span>
      </div>
    </TransitionContext.Provider>
  );
}
