"use client";

import { useId, useState, type FormEvent } from "react";
import { cart, getCartTotals, useCart } from "@/lib/cart-store";
import { formatMoney } from "@/lib/products";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { btn } from "@/components/ui/button";
import { site } from "@/lib/site";

type Field = { name: string; label: string; type?: string; autoComplete?: string; span?: boolean };

const fields: Field[] = [
  { name: "email", label: "Email", type: "email", autoComplete: "email", span: true },
  { name: "firstName", label: "First name", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", autoComplete: "family-name" },
  { name: "address", label: "Address", autoComplete: "street-address", span: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "zip", label: "ZIP code", autoComplete: "postal-code" },
];

/** Demo checkout: validates the form and shows a confirmation. No payment, no data sent. */
export function CheckoutView() {
  const uid = useId();
  const { lines, hydrated } = useCart();
  const totals = getCartTotals(lines);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [order, setOrder] = useState<{ id: string; total: number } | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) ?? "").trim();
      if (!v) next[f.name] = `${f.label} is required.`;
      else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) next[f.name] = "Enter a valid email address.";
    }
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const id = `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setOrder({ id, total: totals.total });
    cart.clear();
    window.scrollTo({ top: 0 });
  };

  if (order) {
    return (
      <div role="status" className="rounded-[2rem] bg-theme-fg p-8 text-theme-bg md:p-14">
        <p className="text-xs font-bold uppercase tracking-[0.25em]">Demo order {order.id}</p>
        <h2 className="mt-4 font-display text-huge">Cleared for take-off.</h2>
        <p className="mt-6 max-w-xl text-lg">
          This is where a real store would confirm your order of {formatMoney(order.total)}. Since this is a portfolio
          demo, nothing was charged, no order was created and none of your details were stored or sent.
        </p>
        <TransitionLink href="/shop" className="mt-8 inline-flex rounded-full bg-theme-bg px-7 py-4 text-sm font-bold uppercase tracking-wider text-theme-fg focus-inverse">
          Back to the shop
        </TransitionLink>
      </div>
    );
  }

  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  if (totals.lines.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-start gap-6 py-10">
        <p className="font-display text-big">Your cart is empty.</p>
        <TransitionLink href="/shop" className={btn.primary}>Shop all flavors</TransitionLink>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <form onSubmit={submit} noValidate className="space-y-10" aria-describedby={`${uid}-demo`}>
        <fieldset>
          <legend className="font-display text-4xl">Contact &amp; shipping</legend>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.name} className={f.span ? "sm:col-span-2" : ""}>
                <label htmlFor={`${uid}-${f.name}`} className="text-xs font-bold uppercase tracking-[0.2em]">
                  {f.label}
                </label>
                <input
                  id={`${uid}-${f.name}`}
                  name={f.name}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  aria-invalid={!!errors[f.name]}
                  aria-describedby={errors[f.name] ? `${uid}-${f.name}-err` : undefined}
                  className="mt-2 w-full rounded-2xl border-2 border-current bg-transparent px-4 py-3.5 text-lg"
                />
                {errors[f.name] && (
                  <p id={`${uid}-${f.name}-err`} className="mt-1.5 text-sm font-bold">
                    {errors[f.name]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-4xl">Payment</legend>
          <div className="mt-6 rounded-2xl border-2 border-dashed border-current p-6">
            <p className="font-bold">Payments are disabled in this demo.</p>
            <p className="mt-2 text-sm">
              In production this step would hand off to Shopify Checkout. No card details are requested or collected here.
            </p>
          </div>
        </fieldset>

        <button type="submit" className={`${btn.primary} w-full py-5 text-base`}>
          Place demo order
        </button>
      </form>

      <aside aria-labelledby={`${uid}-summary`} className="rounded-[2rem] bg-theme-fg p-7 text-theme-bg lg:sticky lg:top-[calc(var(--header-h)+1rem)]">
        <h2 id={`${uid}-summary`} className="font-display text-4xl">Summary</h2>
        <ul className="mt-5 space-y-3">
          {totals.lines.map((l) => (
            <li key={l.variantId} className="flex justify-between gap-4 text-sm">
              <span>
                <strong>{l.quantity} ×</strong> {l.product.title}
                <span className="block opacity-80">{l.variant.title}</span>
              </span>
              <span className="tabular-nums">{formatMoney(l.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-current/30 pt-4">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatMoney(totals.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd className="tabular-nums">{totals.shipping === 0 ? "Free" : formatMoney(totals.shipping)}</dd></div>
          <div className="flex justify-between text-xl font-bold"><dt>Total</dt><dd className="tabular-nums">{formatMoney(totals.total)}</dd></div>
        </dl>
        <p id={`${uid}-demo`} className="mt-5 rounded-xl border-2 border-dashed border-current/50 px-3 py-2 text-center text-xs font-bold">
          {site.demoNotice}
        </p>
      </aside>
    </div>
  );
}
