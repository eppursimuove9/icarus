"use client";

import type { Product, ProductVariant } from "@/data/products";
import { CanArt } from "./CanArt";
import { PackArt, SachetArt } from "./PackArt";

type Props = {
  product: Product;
  variant?: ProductVariant;
  view?: "hero" | "pack";
  className?: string;
  label?: string;
};

/** Picks the right illustration for a product / variant combination. */
export function ProductArt({ product, variant, view = "hero", className, label }: Props) {
  const format = variant?.format ?? product.formats[0];
  const size = format === "can-500" ? "500" : "250";
  const zero = product.zeroSugar && product.flavor !== "zero-cloud";

  if (format === "sachet") {
    return (
      <SachetArt
        flavor={product.flavor}
        count={view === "pack" ? variant?.pack : undefined}
        className={className}
        label={label}
      />
    );
  }

  if (product.kind === "variety" || view === "pack") {
    return (
      <PackArt
        flavors={product.flavors}
        zero={zero}
        pack={variant?.pack ?? 12}
        size={size}
        className={className}
        label={label}
      />
    );
  }

  return (
    <CanArt flavor={product.flavor} zero={zero} size={size} className={className} label={label} />
  );
}
