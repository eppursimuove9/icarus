"use client";

import { useRef } from "react";
import type { Product } from "@/data/products";
import { formatShort } from "@/data/products";
import { getFlavor } from "@/data/flavors";
import { ProductArt } from "@/components/art/ProductArt";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { formatMoney, getDefaultVariant, getPriceRange } from "@/lib/products";
import { cart } from "@/lib/cart-store";
import { flyToCart } from "@/lib/fly-to-cart";

export function ProductCard({ product }: { product: Product }) {
  const flavor = getFlavor(product.flavor);
  const { min } = getPriceRange(product);
  const btnRef = useRef<HTMLButtonElement>(null);
  const variant = getDefaultVariant(product);

  const quickAdd = () => {
    flyToCart(btnRef.current, flavor.theme.bg, () => cart.add(variant.id, 1, false));
  };

  const badges = [
    product.zeroSugar && "Zero sugar",
    product.tags.includes("new") && "New",
    product.tags.includes("bestseller") && "Best seller",
    product.kind === "variety" && "Variety",
  ].filter(Boolean) as string[];

  return (
    <article
      data-flip-id={product.handle}
      className="group relative flex w-full flex-col overflow-hidden rounded-2xl sm:rounded-[2rem]"
      style={{ background: flavor.theme.bg, color: flavor.theme.fg }}
    >
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden p-4 pt-9 sm:p-8">
        <div
          className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-700 ease-out-expo group-hover:scale-110"
          style={{ background: flavor.theme.accent, opacity: 0.85 }}
          aria-hidden="true"
        />
        <div className="relative h-[82%] w-full transition-transform duration-700 ease-out-expo group-hover:-translate-y-3 group-hover:rotate-[-4deg] group-hover:scale-105">
          <ProductArt product={product} variant={variant} className="mx-auto h-full w-auto drop-shadow-[0_24px_24px_rgba(0,0,0,0.3)]" />
        </div>
        <ul className="absolute left-2.5 right-2.5 top-2.5 flex flex-wrap gap-1 sm:left-4 sm:right-4 sm:top-4 sm:gap-1.5" aria-label="Highlights">
          {badges.map((b) => (
            <li
              key={b}
              className="rounded-full px-2 py-0.5 text-[9px] font-bold sm:px-2.5 sm:py-1 sm:text-[11px] uppercase tracking-wider"
              style={{ background: flavor.theme.fg, color: flavor.theme.bg }}
            >
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 p-3 pt-0 sm:gap-4 sm:p-6 sm:pt-0">
        <div>
          <h3 className="font-display text-xl leading-none sm:text-3xl">
            <TransitionLink
              href={`/products/${product.handle}`}
              data-cursor="View"
              className="after:absolute after:inset-0 after:content-['']"
              style={{ outlineColor: flavor.theme.fg }}
            >
              {product.title}
            </TransitionLink>
          </h3>
          <p className="mt-1 text-xs font-medium sm:text-sm">{product.tagline}</p>
          <p className="mt-2 hidden text-xs font-bold uppercase tracking-wider opacity-80 sm:block">
            {product.formats.map((f) => formatShort[f]).join(" · ")}
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p className="text-sm font-bold sm:text-base">
            <span className="text-[10px] font-medium uppercase tracking-wider sm:text-xs">From </span>
            {formatMoney(min)}
          </p>
          <button
            ref={btnRef}
            type="button"
            onClick={quickAdd}
            className="relative z-10 min-h-11 w-full rounded-full px-4 py-2.5 text-xs sm:w-auto font-bold uppercase tracking-wider transition-transform active:scale-95"
            style={{ background: flavor.theme.fg, color: flavor.theme.bg, outlineColor: flavor.theme.fg }}
            aria-label={`Quick add ${product.title}, ${variant.title}`}
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}
