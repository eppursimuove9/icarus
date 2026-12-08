"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useTransitionNavigate } from "@/components/providers/PageTransition";

type Props = ComponentProps<typeof Link> & { href: string };

/** next/link that plays the curtain transition for cross-page navigations. */
export function TransitionLink({ href, onNavigate, ...rest }: Props) {
  const ctx = useTransitionNavigate();
  return (
    <Link
      href={href}
      onNavigate={(e) => {
        onNavigate?.(e);
        if (!ctx) return;
        const url = new URL(href, window.location.href);
        if (url.pathname === window.location.pathname) return; // same page / hash
        e.preventDefault();
        ctx.navigate(href);
      }}
      {...rest}
    />
  );
}
