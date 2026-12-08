"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";

let refreshTimer: number | undefined;
function scheduleRefresh() {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, 150);
}

/**
 * Becomes true once the browser is idle after load. Each caller gets its own
 * idle callback, so animation setup is split into many short tasks instead of
 * one long one during hydration (keeps Total Blocking Time low).
 */
export function useIdleReady(timeout = 2500) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let id = 0;
    let cancelled = false;
    const ric =
      window.requestIdleCallback ??
      ((cb: IdleRequestCallback) => window.setTimeout(() => cb({ didTimeout: true, timeRemaining: () => 0 }), 200));
    const cic = window.cancelIdleCallback ?? window.clearTimeout;
    const schedule = () => {
      id = ric(
        () => {
          if (cancelled) return;
          setReady(true);
          scheduleRefresh();
        },
        { timeout },
      ) as number;
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      cic(id);
    };
  }, [timeout]);
  return ready;
}

/** True once the element is within `margin` of the viewport (then stays true). */
export function useNearViewport<T extends Element>(ref: React.RefObject<T | null>, margin = "300px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}
