"use client";

import { gsap } from "@/lib/gsap";
import { defaultTheme, type FlavorTheme } from "@/data/flavors";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Re-skins the whole page by tweening the root CSS custom properties.
 * Everything themed reads --theme-bg / --theme-fg / --theme-accent.
 */
export function applyTheme(theme: FlavorTheme = defaultTheme, duration = 0.8) {
  const root = document.documentElement;
  const vars = {
    "--theme-bg": theme.bg,
    "--theme-fg": theme.fg,
    "--theme-accent": theme.accent,
  };
  gsap.killTweensOf(root, Object.keys(vars).join(","));
  if (duration === 0 || prefersReducedMotion()) {
    gsap.set(root, vars);
    return;
  }
  gsap.to(root, { ...vars, duration, ease: "power2.out", overwrite: "auto" });
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute("content", theme.bg);
}

export function resetTheme(duration = 0.8) {
  applyTheme(defaultTheme, duration);
}

/** The theme a page "rests" on (flavor sections return to it when they end). */
let baseTheme: FlavorTheme = defaultTheme;

export function setBaseTheme(theme: FlavorTheme, duration = 0.8) {
  baseTheme = theme;
  applyTheme(theme, duration);
}

export function restoreBaseTheme(duration = 0.8) {
  applyTheme(baseTheme, duration);
}

export function getBaseTheme() {
  return baseTheme;
}
