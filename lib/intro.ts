"use client";

/** Coordination between the preloader and the hero intro animation. */
declare global {
  interface Window {
    __icarusIntro?: "pending" | "played" | "skipped";
  }
}

export const INTRO_EVENT = "icarus:intro-done";
export { PRELOADER_KEY } from "@/lib/constants";

export function markIntro(state: "played" | "skipped") {
  window.__icarusIntro = state;
  window.dispatchEvent(new CustomEvent(INTRO_EVENT, { detail: state }));
}

/** Calls back once the preloader has finished (or immediately if it already did). */
export function onIntroDone(cb: (played: boolean) => void) {
  const state = window.__icarusIntro;
  if (state === "played" || state === "skipped") {
    cb(false);
    return () => {};
  }
  const handler = (e: Event) => cb((e as CustomEvent).detail === "played");
  window.addEventListener(INTRO_EVENT, handler, { once: true });
  return () => window.removeEventListener(INTRO_EVENT, handler);
}
