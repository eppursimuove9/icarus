"use client";

import { useEffect, useRef } from "react";
import { cart, getCartTotals, useCart } from "@/lib/cart-store";
import { formatMoney } from "@/lib/products";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/components/providers/SmoothScroll";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { btn } from "@/components/ui/button";
import { site } from "@/lib/site";
import { CartLineItem, FreeShippingBar } from "./CartLines";

/** Accessible side drawer (modal dialog with focus trap). */
export function CartDrawer() {
  const { isOpen, lines } = useCart();
  const totals = getCartTotals(lines);
  const panel = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const w = wrapper.current;
      if (!w || !panel.current || !overlay.current) return;
      if (isOpen) {
        lastFocus.current = document.activeElement as HTMLElement;
        getLenis()?.stop();
        gsap.set(w, { visibility: "visible" });
        gsap.fromTo(overlay.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 });
        gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: "expo.out" });
        gsap.fromTo(
          panel.current.querySelectorAll("[data-drawer-item]"),
          { x: 60, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05, delay: 0.15 },
        );
        panel.current.querySelector<HTMLElement>("[data-drawer-close]")?.focus({ preventScroll: true });
      } else {
        getLenis()?.start();
        gsap.to(overlay.current, { autoAlpha: 0, duration: 0.4 });
        gsap.to(panel.current, {
          xPercent: 100,
          duration: 0.6,
          ease: "expo.inOut",
          onComplete: () => {
            gsap.set(w, { visibility: "hidden" });
          },
        });
        lastFocus.current?.focus?.({ preventScroll: true });
      }
    },
    { dependencies: [isOpen] },
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cart.close();
      if (e.key === "Tab" && panel.current) {
        const focusables = panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <div ref={wrapper} className="fixed inset-0 z-[80]" style={{ visibility: "hidden" }} inert={!isOpen}>
      <div
        ref={overlay}
        className="absolute inset-0 bg-ink/50 backdrop-blur-[2px]"
        onClick={() => cart.close()}
        aria-hidden="true"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-theme-bg text-theme-fg shadow-2xl"
        data-lenis-prevent
      >
        <div className="flex items-center justify-between border-b border-current/15 px-6 py-5" data-drawer-item>
          <h2 id="cart-title" className="font-display text-4xl">
            Your cart <span className="tabular-nums">({totals.count})</span>
          </h2>
          <button
            type="button"
            data-drawer-close
            onClick={() => cart.close()}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-current text-xl"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="px-6 pt-4" data-drawer-item>
          <FreeShippingBar toFreeShipping={totals.toFreeShipping} subtotal={totals.subtotal} />
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {totals.lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 py-16 text-center" data-drawer-item>
              <p className="font-display text-5xl">Nothing on board.</p>
              <p className="opacity-80">Your cart is empty. Time to pick a flavor.</p>
              <TransitionLink href="/shop" onClick={() => cart.close()} className={btn.primary}>
                Shop all flavors
              </TransitionLink>
            </div>
          ) : (
            <ul className="divide-y divide-current/15">
              {totals.lines.map((line) => (
                <CartLineItem key={line.variantId} line={line} compact onNavigate={() => cart.close()} />
              ))}
            </ul>
          )}
        </div>

        {totals.lines.length > 0 && (
          <div className="space-y-4 border-t border-current/15 px-6 py-5" data-drawer-item>
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatMoney(totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd className="tabular-nums">{totals.shipping === 0 ? "Free" : formatMoney(totals.shipping)}</dd>
              </div>
              <div className="flex justify-between pt-1 text-lg font-bold">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatMoney(totals.total)}</dd>
              </div>
            </dl>
            <div className="grid grid-cols-2 gap-3">
              <TransitionLink href="/cart" onClick={() => cart.close()} className={btn.outline}>
                View cart
              </TransitionLink>
              <TransitionLink href="/checkout" onClick={() => cart.close()} className={btn.primary}>
                Checkout
              </TransitionLink>
            </div>
            <p className="rounded-xl border-2 border-dashed border-current/40 px-3 py-2 text-center text-xs font-bold">
              {site.demoNotice}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
