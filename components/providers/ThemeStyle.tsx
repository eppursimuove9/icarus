"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { themeForPath } from "@/lib/route-theme";

/**
 * Server-renders the first route's theme as :root variables so the page paints
 * in the right colors before hydration. Later navigations are handled by
 * <PageTheme>, which tweens inline variables on <html> (they take precedence).
 */
export function ThemeStyle() {
  const pathname = usePathname();
  const [theme] = useState(() => themeForPath(pathname));
  return (
    <style>{`:root{--theme-bg:${theme.bg};--theme-fg:${theme.fg};--theme-accent:${theme.accent}}`}</style>
  );
}
