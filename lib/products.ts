/**
 * Commerce data layer.
 *
 * Every page reads products through these async functions only. Today they
 * resolve against the local sample catalog in `data/products.ts`; to go live
 * with Shopify headless, re-implement them with Storefront API queries
 * (`products`, `productByHandle`, `productRecommendations`) and map the
 * response to the same `Product` type. No component needs to change.
 */
import {
  products as catalog,
  formatLabels,
  type FormatId,
  type Product,
  type ProductVariant,
} from "@/data/products";
import type { FlavorId } from "@/data/flavors";

export type { Product, ProductVariant, FormatId };
export { formatLabels };

export type ProductFilters = {
  flavor?: FlavorId | null;
  format?: FormatId | null;
  zeroSugar?: boolean;
};

export function filterProducts(list: Product[], filters: ProductFilters): Product[] {
  return list.filter((p) => {
    if (filters.flavor && !p.flavors.includes(filters.flavor)) return false;
    if (filters.format && !p.formats.includes(filters.format)) return false;
    if (filters.zeroSugar && !p.zeroSugar) return false;
    return true;
  });
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  return filterProducts(catalog, filters);
}

export async function getProduct(handle: string): Promise<Product | null> {
  return catalog.find((p) => p.handle === handle) ?? null;
}

export async function getProductHandles(): Promise<string[]> {
  return catalog.map((p) => p.handle);
}

export async function getRelatedProducts(handle: string, limit = 4): Promise<Product[]> {
  const product = await getProduct(handle);
  if (!product) return [];
  const scored = catalog
    .filter((p) => p.handle !== handle)
    .map((p) => {
      let score = 0;
      if (p.flavors.some((f) => product.flavors.includes(f))) score += 3;
      if (p.zeroSugar === product.zeroSugar) score += 1;
      if (p.formats.some((f) => product.formats.includes(f))) score += 1;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.p);
}

/** Synchronous lookup for client components (cart) that only hold ids. */
export function findVariant(variantId: string):
  | { product: Product; variant: ProductVariant }
  | null {
  for (const product of catalog) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  return null;
}

export function getPriceRange(product: Product) {
  const prices = product.variants.map((v) => Number(v.price.amount));
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function getDefaultVariant(product: Product): ProductVariant {
  // Prefer the 12-pack of the first format: the best value most people pick.
  return (
    product.variants.find((v) => v.format === product.formats[0] && v.pack === 12) ??
    product.variants[0]
  );
}

export function formatMoney(amount: number | string, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(
    Number(amount),
  );
}
