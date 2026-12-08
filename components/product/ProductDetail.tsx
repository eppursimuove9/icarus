"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import type { Product, FormatId } from "@/data/products";
import { formatLabels } from "@/data/products";
import { getFlavor } from "@/data/flavors";
import { ProductArt } from "@/components/art/ProductArt";
import { CanArt } from "@/components/art/CanArt";
import { formatMoney, getDefaultVariant } from "@/lib/products";
import { cart } from "@/lib/cart-store";
import { flyToCart } from "@/lib/fly-to-cart";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import { QuantityStepper } from "@/components/cart/CartLines";

const lifestyleByFlavor: Record<string, { src: string; alt: string }> = {
  "solar-mango": { src: "/images/lifestyle/surf.jpg", alt: "Surfer inside a turquoise barrel wave at dawn" },
  "sky-rush": { src: "/images/lifestyle/above-clouds.jpg", alt: "Mountain peaks above a sea of clouds" },
  "wax-melt-cherry": { src: "/images/lifestyle/skate.jpg", alt: "Skateboard popping off a ramp at sunset" },
  "zero-cloud": { src: "/images/lifestyle/climb.jpg", alt: "Climber on a limestone overhang above the sea" },
};

type Slide = { key: string; label: string; render: () => React.ReactNode };

export function ProductDetail({ product }: { product: Product }) {
  const flavor = getFlavor(product.flavor);
  const uid = useId();
  const initial = getDefaultVariant(product);
  const [format, setFormat] = useState<FormatId>(initial.format);
  const [pack, setPack] = useState<number>(initial.pack);
  const [qty, setQty] = useState(1);
  const [slide, setSlide] = useState(0);
  const [added, setAdded] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const addBtn = useRef<HTMLButtonElement>(null);

  // Preselect a variant from ?variant= (links from structured data / cart).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("variant");
    const v = product.variants.find((x) => x.id === id);
    if (v) {
      // Syncing from the URL (an external system) after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormat(v.format);
      setPack(v.pack);
    }
  }, [product]);

  const packsForFormat = useMemo(
    () => product.variants.filter((v) => v.format === format),
    [product, format],
  );
  const variant =
    packsForFormat.find((v) => v.pack === pack) ?? packsForFormat[0];

  const life = lifestyleByFlavor[product.flavor];
  const slides: Slide[] = [
    {
      key: "hero",
      label: "Product",
      render: () => (
        <ProductArt product={product} variant={variant} className="h-full w-auto drop-shadow-[0_40px_40px_rgba(0,0,0,0.35)]" label={`${product.title}, ${formatLabels[variant.format]}`} />
      ),
    },
    {
      key: "pack",
      label: "Pack",
      render: () => (
        <ProductArt product={product} variant={variant} view="pack" className="h-auto w-full max-w-[34rem] drop-shadow-[0_30px_30px_rgba(0,0,0,0.3)]" label={`${product.title} ${variant.title}`} />
      ),
    },
    {
      key: "life",
      label: "Lifestyle",
      render: () => (
        <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
          <Image src={life.src} alt={life.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          {product.formats[0] !== "sachet" && (
            <div className="absolute bottom-[-6%] right-[8%] h-[62%]">
              <CanArt flavor={product.flavor} zero={product.zeroSugar && product.flavor !== "zero-cloud"} className="h-full w-auto rotate-[8deg] drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)]" />
            </div>
          )}
        </div>
      ),
    },
  ];

  // Animate the stage whenever the slide or the variant art changes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-stage-item]",
          { autoAlpha: 0, y: 40, rotate: -4, scale: 0.94 },
          { autoAlpha: 1, y: 0, rotate: 0, scale: 1, duration: 0.9, ease: "expo.out" },
        );
      });
      return () => mm.revert();
    },
    { scope: stage, dependencies: [slide, variant.id] },
  );

  const onThumbKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = (i + (e.key === "ArrowRight" ? 1 : -1) + slides.length) % slides.length;
      setSlide(next);
      document.getElementById(`${uid}-thumb-${next}`)?.focus();
    }
  };

  const add = () => {
    flyToCart(addBtn.current, flavor.theme.accent, () => {
      cart.add(variant.id, qty, true);
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1800);
    });
  };

  const unit = Number(variant.price.amount) / variant.pack;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* Gallery */}
      <div className="lg:sticky lg:top-[calc(var(--header-h)+1rem)] lg:self-start">
        <div
          ref={stage}
          id={`${uid}-stage`}
          role="tabpanel"
          aria-labelledby={`${uid}-thumb-${slide}`}
          className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] p-8"
          style={{ background: "color-mix(in srgb, var(--theme-fg) 8%, var(--theme-bg))" }}
        >
          <div
            className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "var(--theme-accent)" }}
            aria-hidden="true"
          />
          <div data-stage-item key={`${slides[slide].key}-${variant.id}`} className="relative flex h-[88%] w-full items-center justify-center">
            {slides[slide].render()}
          </div>
        </div>
        <div role="tablist" aria-label="Product images" className="mt-4 flex gap-3">
          {slides.map((s, i) => (
            <button
              key={s.key}
              id={`${uid}-thumb-${i}`}
              type="button"
              role="tab"
              aria-selected={slide === i}
              aria-controls={`${uid}-stage`}
              tabIndex={slide === i ? 0 : -1}
              onClick={() => setSlide(i)}
              onKeyDown={(e) => onThumbKey(e, i)}
              className={`relative grid h-20 w-20 place-items-center overflow-hidden rounded-2xl border-2 transition-all md:h-24 md:w-24 ${
                slide === i ? "border-current" : "border-transparent opacity-75 hover:opacity-100"
              }`}
              style={{ background: "color-mix(in srgb, var(--theme-fg) 8%, var(--theme-bg))" }}
            >
              <span className="sr-only">{s.label}</span>
              <span className="pointer-events-none flex h-[80%] w-[80%] items-center justify-center" aria-hidden="true">
                {s.key === "life" ? (
                  <Image src={life.src} alt="" fill sizes="96px" className="object-cover" />
                ) : (
                  s.render()
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Purchase panel */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.25em]">
          {product.kind === "variety" ? "Variety pack" : flavor.name} {product.zeroSugar ? "· Zero sugar" : ""}
        </p>
        <h1 className="mt-3 font-display text-huge">{product.title}</h1>
        <p className="mt-3 text-xl font-medium">{product.tagline}</p>
        <p className="mt-6 text-lg leading-relaxed">{product.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Highlights">
          {product.highlights.map((h) => (
            <li key={h} className="rounded-full border-2 border-current px-3 py-1.5 text-xs font-bold uppercase tracking-wider">
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-10 space-y-8 border-t-2 border-current pt-8">
          {product.formats.length > 1 && (
            <fieldset>
              <legend className="mb-3 text-xs font-bold uppercase tracking-[0.25em]">Format</legend>
              <div className="flex flex-wrap gap-2">
                {product.formats.map((f) => (
                  <label key={f} className="cursor-pointer">
                    <input
                      type="radio"
                      name={`${uid}-format`}
                      value={f}
                      checked={format === f}
                      onChange={() => {
                        setFormat(f);
                        if (!product.variants.some((v) => v.format === f && v.pack === pack)) {
                          setPack(product.variants.find((v) => v.format === f)!.pack);
                        }
                      }}
                      className="peer sr-only"
                    />
                    <span className="inline-block rounded-full border-2 border-current px-5 py-3 text-sm font-bold uppercase tracking-wider transition-colors peer-checked:bg-theme-fg peer-checked:text-theme-bg peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-current">
                      {formatLabels[f]}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className="mb-3 text-xs font-bold uppercase tracking-[0.25em]">
              {format === "sachet" ? "Box size" : "Pack size"}
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {packsForFormat.map((v) => (
                <label key={v.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name={`${uid}-pack`}
                    value={v.pack}
                    checked={variant.id === v.id}
                    onChange={() => setPack(v.pack)}
                    className="peer sr-only"
                  />
                  <span className="flex h-full flex-col rounded-2xl border-2 border-current p-3 transition-colors peer-checked:bg-theme-fg peer-checked:text-theme-bg peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-current">
                    <span className="font-display text-3xl leading-none">
                      {v.pack}
                      <span className="ml-1 text-base">{format === "sachet" ? "sticks" : "pack"}</span>
                    </span>
                    <span className="mt-1 text-sm font-bold">{formatMoney(v.price.amount)}</span>
                    {v.compareAtPrice && (
                      <span className="text-xs">
                        Save {Math.round((1 - Number(v.price.amount) / Number(v.compareAtPrice.amount)) * 100)}%
                      </span>
                    )}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-5xl leading-none tabular-nums" aria-live="polite">
                {formatMoney(Number(variant.price.amount) * qty)}
              </p>
              <p className="mt-1 text-sm">
                {variant.compareAtPrice && (
                  <s className="mr-2 opacity-75">{formatMoney(Number(variant.compareAtPrice.amount) * qty)}</s>
                )}
                {formatMoney(unit)} per {format === "sachet" ? "stick" : "can"}
              </p>
            </div>
            <QuantityStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(cart.maxQuantity, n)))} label="Quantity" />
          </div>

          <button
            ref={addBtn}
            type="button"
            onClick={add}
            className="group relative flex w-full items-center justify-center overflow-hidden rounded-full bg-theme-fg px-8 py-5 text-base font-bold uppercase tracking-wider text-theme-bg transition-transform active:scale-[0.98]"
            data-cursor="Add"
          >
            <span className="relative block overflow-hidden">
              <span className={`block transition-transform duration-500 ease-out-expo ${added ? "-translate-y-full" : ""}`}>
                Add to cart — {variant.title}
              </span>
              <span aria-hidden={!added} className={`absolute inset-0 block text-center transition-transform duration-500 ease-out-expo ${added ? "" : "translate-y-full"}`}>
                Added. Wheels up ✓
              </span>
            </span>
          </button>
          <p className="text-center text-xs font-bold">{site.demoNotice}</p>
        </div>
      </div>
    </div>
  );
}
