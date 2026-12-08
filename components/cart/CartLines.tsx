"use client";

import { cart, getCartTotals } from "@/lib/cart-store";
import { formatMoney } from "@/lib/products";
import { ProductArt } from "@/components/art/ProductArt";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { getFlavor } from "@/data/flavors";

type Detailed = ReturnType<typeof getCartTotals>["lines"][number];

export function QuantityStepper({ value, onChange, label, size = "md" }: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const h = size === "sm" ? "h-9" : "h-12";
  return (
    <div className={`inline-flex ${h} items-center rounded-full border-2 border-current`} role="group" aria-label={label}>
      <button
        type="button"
        className={`${h} w-10 rounded-l-full text-lg font-bold`}
        onClick={() => onChange(value - 1)}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <output className="w-8 text-center font-bold tabular-nums" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className={`${h} w-10 rounded-r-full text-lg font-bold disabled:opacity-40`}
        onClick={() => onChange(value + 1)}
        disabled={value >= cart.maxQuantity}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

export function CartLineItem({ line, compact = false, onNavigate }: {
  line: Detailed;
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const { product, variant } = line;
  const theme = getFlavor(product.flavor).theme;
  return (
    <li className="flex gap-4 py-5" data-drawer-item>
      <TransitionLink
        href={`/products/${product.handle}`}
        onClick={onNavigate}
        className={`grid shrink-0 place-items-center rounded-2xl ${compact ? "h-24 w-20" : "h-32 w-28"}`}
        style={{ background: theme.bg }}
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProductArt product={product} variant={variant} className="h-[85%] w-auto" />
      </TransitionLink>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <TransitionLink
              href={`/products/${product.handle}`}
              onClick={onNavigate}
              className="font-display text-xl leading-tight hover:underline"
            >
              {product.title}
            </TransitionLink>
            <p className="text-sm opacity-80">{variant.title}</p>
          </div>
          <p className="font-bold tabular-nums">{formatMoney(line.lineTotal)}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <QuantityStepper
            size="sm"
            value={line.quantity}
            label={`Quantity for ${product.title}, ${variant.title}`}
            onChange={(n) => cart.setQuantity(variant.id, n)}
          />
          <button
            type="button"
            onClick={() => cart.remove(variant.id)}
            className="text-xs font-bold uppercase tracking-wider underline underline-offset-4"
          >
            Remove<span className="sr-only"> {product.title}</span>
          </button>
        </div>
      </div>
    </li>
  );
}

export function FreeShippingBar({ toFreeShipping, subtotal }: { toFreeShipping: number; subtotal: number }) {
  const pct = Math.min(100, (subtotal / (subtotal + toFreeShipping || 1)) * 100);
  return (
    <div>
      <p className="text-sm font-bold" aria-live="polite">
        {toFreeShipping > 0
          ? `You're ${formatMoney(toFreeShipping)} away from free shipping.`
          : "Free shipping unlocked. Wheels up."}
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-current/15" aria-hidden="true">
        <div
          className="h-full rounded-full bg-current transition-[width] duration-700 ease-out-expo"
          style={{ width: `${toFreeShipping > 0 ? pct : 100}%` }}
        />
      </div>
    </div>
  );
}
