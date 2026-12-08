"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";
import { cart, getCartTotals, useCart } from "@/lib/cart-store";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/components/providers/SmoothScroll";

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lines, lastAddedAt, hydrated } = useCart();
  const count = getCartTotals(lines).count;

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let hidden = false;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        const shouldHide = y > last && y > 300;
        if (shouldHide !== hidden && headerRef.current) {
          hidden = shouldHide;
          gsap.to(headerRef.current, {
            yPercent: hidden ? -110 : 0,
            duration: 0.5,
            ease: "expo.out",
          });
        }
        last = y;
      });
    };
    // Keyboard users: reveal the header whenever focus enters it.
    const header = headerRef.current;
    const onFocus = () => {
      hidden = false;
      if (header) gsap.to(header, { yPercent: 0, duration: 0.3 });
    };
    header?.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      header?.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Cart badge bump whenever something is added.
  useGSAP(() => {
    if (!lastAddedAt || !badgeRef.current) return;
    gsap.fromTo(badgeRef.current, { scale: 1.8 }, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.35)" });
  }, [lastAddedAt]);

  // Close the mobile menu on navigation / when the route is hidden.
  useLayoutEffect(() => () => setMenuOpen(false), []);
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
  }

  // Mobile menu animation, scroll lock, focus management.
  useGSAP(
    () => {
      const menu = menuRef.current;
      if (!menu) return;
      const links = menu.querySelectorAll("[data-menu-link]");
      if (menuOpen) {
        getLenis()?.stop();
        gsap.set(menu, { visibility: "visible" });
        gsap.fromTo(menu, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.9, ease: "expo.inOut" });
        gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.05, delay: 0.25 });
        (menu.querySelector("a") as HTMLElement | null)?.focus({ preventScroll: true });
      } else {
        getLenis()?.start();
        gsap.to(menu, {
          clipPath: "circle(0% at 100% 0%)",
          duration: 0.6,
          ease: "expo.inOut",
          onComplete: () => { gsap.set(menu, { visibility: "hidden" }); },
        });
      }
    },
    { dependencies: [menuOpen] },
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-theme-fg px-5 py-3 text-sm font-bold text-theme-bg focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
          scrolled ? "bg-theme-bg/85 shadow-[0_1px_0_0_color-mix(in_srgb,var(--theme-fg)_15%,transparent)] backdrop-blur-md" : ""
        }`}
      >
        <div className="mx-auto flex h-[var(--header-h)] max-w-[1600px] items-center justify-between px-5 md:px-8">
          <TransitionLink href="/" aria-label="Icarus home" className="relative z-[60] rounded-md">
            <Logo />
          </TransitionLink>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active = item.href === pathname;
                return (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative inline-block overflow-hidden rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wider"
                    >
                      <span className="relative block overflow-hidden">
                        <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
                          {item.label}
                        </span>
                        <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
                          {item.label}
                        </span>
                      </span>
                      {active && <span className="absolute inset-x-4 bottom-1 h-0.5 bg-current" />}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-[60] flex items-center gap-2">
            <button
              type="button"
              onClick={() => cart.open()}
              className="inline-flex items-center gap-2 rounded-full bg-theme-fg px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-theme-bg transition-transform active:scale-95"
              aria-label={`Open cart, ${hydrated ? count : 0} items`}
              data-cart-target
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path d="M6 7h12l-1 13H7L6 7Zm3 0a3 3 0 0 1 6 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              <span
                ref={badgeRef}
                className="grid h-5 min-w-5 place-items-center rounded-full bg-theme-bg px-1 text-[11px] tabular-nums text-theme-fg"
              >
                {hydrated ? count : 0}
              </span>
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-current md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${menuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className="fixed inset-0 z-40 flex flex-col justify-end bg-theme-fg px-5 pb-10 pt-24 text-theme-bg md:hidden"
        style={{ visibility: "hidden", clipPath: "circle(0% at 100% 0%)" }}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="overflow-hidden">
                <TransitionLink
                  href={item.href}
                  data-menu-link
                  onClick={() => setMenuOpen(false)}
                  className="focus-inverse block py-1 font-display text-[16vw] leading-[0.95]"
                >
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-8 text-sm font-bold uppercase tracking-widest opacity-80">Fly higher · Burn brighter</p>
      </div>
    </>
  );
}
