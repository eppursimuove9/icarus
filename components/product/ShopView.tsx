"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Product, FormatId } from "@/data/products";
import { formatLabels } from "@/data/products";
import { flavors, type FlavorId } from "@/data/flavors";
import { filterProducts, type ProductFilters } from "@/lib/products";
import { Flip, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { ProductCard } from "./ProductCard";

const formatIds: FormatId[] = ["can-250", "can-500", "sachet"];

function parse(params: URLSearchParams | null): ProductFilters {
  const flavor = params?.get("flavor");
  const format = params?.get("format");
  return {
    flavor: flavors.some((f) => f.id === flavor) ? (flavor as FlavorId) : null,
    format: formatIds.includes(format as FormatId) ? (format as FormatId) : null,
    zeroSugar: params?.get("zero") === "1",
  };
}

function toQuery(f: ProductFilters) {
  const q = new URLSearchParams();
  if (f.flavor) q.set("flavor", f.flavor);
  if (f.format) q.set("format", f.format);
  if (f.zeroSugar) q.set("zero", "1");
  const s = q.toString();
  return s ? `?${s}` : "";
}

function Chip({ active, onClick, children, swatch }: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  swatch?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border-2 border-current px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${
        active ? "bg-theme-fg text-theme-bg" : "hover:bg-theme-fg/10"
      }`}
    >
      {swatch && <span className="h-3.5 w-3.5 rounded-full border-2 border-current" style={{ background: swatch }} aria-hidden="true" />}
      {children}
    </button>
  );
}

/** Product grid with filters. Filter state lives in the URL (shareable). */
export function ShopView({ products, params = null }: { products: Product[]; params?: URLSearchParams | null }) {
  const [local, setLocal] = useState<ProductFilters | null>(null);
  const paramString = params?.toString() ?? "";
  // External navigation (e.g. a footer link to /shop?zero=1) wins over local state.
  const [prevParams, setPrevParams] = useState(paramString);
  if (prevParams !== paramString) {
    setPrevParams(paramString);
    setLocal(null);
  }
  const filters = local ?? parse(params);
  const grid = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const results = useMemo(() => filterProducts(products, filters), [products, filters]);

  const update = (next: ProductFilters) => {
    if (grid.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(grid.current.querySelectorAll("[data-flip-id]"));
    }
    setLocal(next);
    window.history.replaceState(null, "", `/shop${toQuery(next)}`);
  };

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !grid.current) return;
    flipState.current = null;
    Flip.from(state, {
      targets: grid.current.querySelectorAll("[data-flip-id]"),
      duration: 0.8,
      ease: "expo.inOut",
      stagger: 0.02,
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.85, y: 40 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: "expo.out" }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.85, duration: 0.4 }),
    });
  }, [results]);

  const active = Boolean(filters.flavor || filters.format || filters.zeroSugar);

  return (
    <div>
      <div className="relative z-30 border-y-2 border-current py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar relative -mx-4 flex gap-6 overflow-x-auto px-4 lg:mx-0 lg:px-0" role="group" aria-label="Filter products">
            <fieldset className="flex shrink-0 items-center gap-2">
              <legend className="sr-only">Flavor</legend>
              <span className="mr-1 text-xs font-bold uppercase tracking-[0.2em]" aria-hidden="true">Flavor</span>
              {flavors.map((f) => (
                <Chip
                  key={f.id}
                  swatch={f.theme.bg}
                  active={filters.flavor === f.id}
                  onClick={() => update({ ...filters, flavor: filters.flavor === f.id ? null : f.id })}
                >
                  {f.short}
                </Chip>
              ))}
            </fieldset>
            <fieldset className="flex shrink-0 items-center gap-2">
              <legend className="sr-only">Format</legend>
              <span className="mr-1 text-xs font-bold uppercase tracking-[0.2em]" aria-hidden="true">Format</span>
              {formatIds.map((id) => (
                <Chip
                  key={id}
                  active={filters.format === id}
                  onClick={() => update({ ...filters, format: filters.format === id ? null : id })}
                >
                  {formatLabels[id]}
                </Chip>
              ))}
            </fieldset>
            <div className="flex shrink-0 items-center">
              <button
                type="button"
                role="switch"
                aria-checked={!!filters.zeroSugar}
                onClick={() => update({ ...filters, zeroSugar: !filters.zeroSugar })}
                className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]"
              >
                <span
                  className={`relative h-7 w-12 rounded-full border-2 border-current transition-colors ${filters.zeroSugar ? "bg-theme-fg" : ""}`}
                  aria-hidden="true"
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full transition-all duration-300 ease-out-expo ${
                      filters.zeroSugar ? "left-[1.4rem] bg-theme-bg" : "left-0.5 bg-theme-fg"
                    }`}
                  />
                </span>
                Zero sugar only
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <p aria-live="polite" className="font-bold">
              {results.length} {results.length === 1 ? "product" : "products"}
            </p>
            {active && (
              <button
                type="button"
                className="text-xs font-bold uppercase tracking-wider underline underline-offset-4"
                onClick={() => update({ flavor: null, format: null, zeroSugar: false })}
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      <h2 className="sr-only">Products</h2>
      {results.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-big">No flights match.</p>
          <p className="mt-3">Try removing a filter.</p>
        </div>
      ) : (
        <ul ref={grid} className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((p) => (
            <li key={p.handle} className="flex">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Reads filters from the URL. Must be rendered inside <Suspense>. */
export function ShopViewFromUrl({ products }: { products: Product[] }) {
  const params = useSearchParams();
  return <ShopView products={products} params={params} />;
}
