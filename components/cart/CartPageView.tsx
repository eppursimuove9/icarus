"use client";

import { getCartTotals, useCart } from "@/lib/cart-store";
import { formatMoney } from "@/lib/products";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { btn } from "@/components/ui/button";
import { site } from "@/lib/site";
import { CartLineItem, FreeShippingBar } from "./CartLines";

export function CartPageView() {
  const { lines, hydrated } = useCart();
  const totals = getCartTotals(lines);

  // Server and first client render show the empty state (no layout shift, fast LCP).
  if (!hydrated || totals.lines.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-start gap-6 py-16">
        <p className="font-display text-big">Nothing on board yet.</p>
        <p className="max-w-md text-lg">Your cart is empty. Four flavors are waiting on the runway.</p>
        <TransitionLink href="/shop" className={btn.primary}>
          Shop all flavors
        </TransitionLink>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
      <ul className="divide-y-2 divide-current/15 border-y-2 border-current">
        {totals.lines.map((line) => (
          <CartLineItem key={line.variantId} line={line} />
        ))}
      </ul>
      <aside aria-labelledby="summary-title" className="rounded-[2rem] bg-theme-fg p-7 text-theme-bg lg:sticky lg:top-[calc(var(--header-h)+1rem)]">
        <h2 id="summary-title" className="font-display text-4xl">Order summary</h2>
        <div className="mt-5">
          <FreeShippingBar toFreeShipping={totals.toFreeShipping} subtotal={totals.subtotal} />
        </div>
        <dl className="mt-6 space-y-2">
          <div className="flex justify-between"><dt>Subtotal ({totals.count} items)</dt><dd className="tabular-nums">{formatMoney(totals.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd className="tabular-nums">{totals.shipping === 0 ? "Free" : formatMoney(totals.shipping)}</dd></div>
          <div className="flex justify-between border-t border-current/30 pt-3 text-xl font-bold"><dt>Total</dt><dd className="tabular-nums">{formatMoney(totals.total)}</dd></div>
        </dl>
        <TransitionLink href="/checkout" className="mt-6 flex w-full items-center justify-center rounded-full bg-theme-bg px-7 py-4 text-sm font-bold uppercase tracking-wider text-theme-fg focus-inverse">
          Go to checkout
        </TransitionLink>
        <p className="mt-4 rounded-xl border-2 border-dashed border-current/50 px-3 py-2 text-center text-xs font-bold">{site.demoNotice}</p>
      </aside>
    </div>
  );
}
