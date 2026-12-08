"use client";

import { useEffect } from "react";
import { setBaseTheme } from "@/lib/theme";
import type { FlavorTheme } from "@/data/flavors";
import { defaultTheme } from "@/data/flavors";

/** Declares the theme of the current page; re-applied when the page is shown again. */
export function PageTheme({ theme = defaultTheme }: { theme?: FlavorTheme }) {
  useEffect(() => {
    const first = !document.documentElement.style.getPropertyValue("--theme-bg");
    setBaseTheme(theme, first ? 0 : 0.6);
  }, [theme]);
  return null;
}
