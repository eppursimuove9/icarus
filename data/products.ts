import type { FlavorId } from "./flavors";

/**
 * Local sample catalog. The shape intentionally mirrors the Shopify Storefront
 * API (handle, title, variants with selectedOptions, price { amount,
 * currencyCode }) so `lib/products.ts` can later be pointed at Shopify headless
 * without touching the UI.
 */

export type FormatId = "can-250" | "can-500" | "sachet";

export type Money = {
  /** Decimal string, exactly like Shopify's MoneyV2.amount */
  amount: string;
  currencyCode: "USD";
};

export type SelectedOption = { name: "Format" | "Pack"; value: string };

export type ProductVariant = {
  id: string;
  sku: string;
  title: string;
  availableForSale: boolean;
  format: FormatId;
  /** Units in the pack (cans or sachets) */
  pack: number;
  price: Money;
  compareAtPrice: Money | null;
  selectedOptions: SelectedOption[];
};

export type NutritionRow = { label: string; value: string; indent?: boolean };

export type Nutrition = {
  servingSize: string;
  rows: NutritionRow[];
};

export type ProductKind = "single" | "variety";

export type Product = {
  id: string;
  handle: string;
  title: string;
  kind: ProductKind;
  /** Primary flavor. Variety packs use the first flavor as their theme. */
  flavor: FlavorId;
  /** Flavors included (variety packs include several) */
  flavors: FlavorId[];
  zeroSugar: boolean;
  tagline: string;
  description: string;
  highlights: string[];
  ingredients: string;
  formats: FormatId[];
  variants: ProductVariant[];
  nutrition: Partial<Record<FormatId, Nutrition>>;
  tags: string[];
};

export const formatLabels: Record<FormatId, string> = {
  "can-250": "250 ml can",
  "can-500": "500 ml can",
  sachet: "Powder sticks",
};

export const formatShort: Record<FormatId, string> = {
  "can-250": "250 ml",
  "can-500": "500 ml",
  sachet: "Sticks",
};

/** Pack sizes and prices (USD) per format */
const priceTable: Record<FormatId, { pack: number; price: number; compareAt?: number }[]> = {
  "can-250": [
    { pack: 4, price: 10.99 },
    { pack: 12, price: 29.99, compareAt: 32.97 },
    { pack: 24, price: 54.99, compareAt: 65.94 },
  ],
  "can-500": [
    { pack: 4, price: 14.99 },
    { pack: 12, price: 41.99, compareAt: 44.97 },
    { pack: 24, price: 77.99, compareAt: 89.94 },
  ],
  sachet: [
    { pack: 10, price: 14.99 },
    { pack: 20, price: 27.99, compareAt: 29.98 },
    { pack: 30, price: 39.99, compareAt: 44.97 },
  ],
};

function money(n: number): Money {
  return { amount: n.toFixed(2), currencyCode: "USD" };
}

function buildVariants(
  handle: string,
  formats: FormatId[],
  packs?: number[],
): ProductVariant[] {
  return formats.flatMap((format) =>
    priceTable[format]
      .filter((row) => !packs || packs.includes(row.pack))
      .map((row) => {
        const packLabel =
          format === "sachet" ? `${row.pack} sticks` : `${row.pack}-pack`;
        return {
          id: `${handle}--${format}--${row.pack}`,
          sku: `ICR-${handle.toUpperCase().replace(/-/g, "").slice(0, 8)}-${format.replace("can-", "C")}-${row.pack}`,
          title: `${formatLabels[format]} / ${packLabel}`,
          availableForSale: true,
          format,
          pack: row.pack,
          price: money(row.price),
          compareAtPrice: row.compareAt ? money(row.compareAt) : null,
          selectedOptions: [
            { name: "Format", value: formatLabels[format] },
            { name: "Pack", value: packLabel },
          ],
        } satisfies ProductVariant;
      }),
  );
}

/* ---------- Nutrition (per serving, illustrative sample values) ---------- */

const sugarCan250: Nutrition = {
  servingSize: "1 can (250 ml)",
  rows: [
    { label: "Calories", value: "110" },
    { label: "Total fat", value: "0 g" },
    { label: "Sodium", value: "105 mg" },
    { label: "Total carbohydrate", value: "27 g" },
    { label: "Total sugars", value: "26 g", indent: true },
    { label: "Protein", value: "0 g" },
    { label: "Niacin (B3)", value: "8 mg" },
    { label: "Vitamin B6", value: "1 mg" },
    { label: "Vitamin B12", value: "1.2 mcg" },
    { label: "Taurine", value: "1000 mg" },
    { label: "Caffeine", value: "80 mg" },
  ],
};

const sugarCan500: Nutrition = {
  servingSize: "1 can (500 ml)",
  rows: [
    { label: "Calories", value: "220" },
    { label: "Total fat", value: "0 g" },
    { label: "Sodium", value: "210 mg" },
    { label: "Total carbohydrate", value: "54 g" },
    { label: "Total sugars", value: "52 g", indent: true },
    { label: "Protein", value: "0 g" },
    { label: "Niacin (B3)", value: "16 mg" },
    { label: "Vitamin B6", value: "2 mg" },
    { label: "Vitamin B12", value: "2.4 mcg" },
    { label: "Taurine", value: "2000 mg" },
    { label: "Caffeine", value: "160 mg" },
  ],
};

const zeroCan250: Nutrition = {
  servingSize: "1 can (250 ml)",
  rows: [
    { label: "Calories", value: "10" },
    { label: "Total fat", value: "0 g" },
    { label: "Sodium", value: "110 mg" },
    { label: "Total carbohydrate", value: "3 g" },
    { label: "Total sugars", value: "0 g", indent: true },
    { label: "Erythritol", value: "3 g", indent: true },
    { label: "Protein", value: "0 g" },
    { label: "Niacin (B3)", value: "8 mg" },
    { label: "Vitamin B6", value: "1 mg" },
    { label: "Vitamin B12", value: "1.2 mcg" },
    { label: "Taurine", value: "1000 mg" },
    { label: "Caffeine", value: "80 mg" },
  ],
};

const zeroCan500: Nutrition = {
  servingSize: "1 can (500 ml)",
  rows: [
    { label: "Calories", value: "20" },
    { label: "Total fat", value: "0 g" },
    { label: "Sodium", value: "220 mg" },
    { label: "Total carbohydrate", value: "6 g" },
    { label: "Total sugars", value: "0 g", indent: true },
    { label: "Erythritol", value: "6 g", indent: true },
    { label: "Protein", value: "0 g" },
    { label: "Niacin (B3)", value: "16 mg" },
    { label: "Vitamin B6", value: "2 mg" },
    { label: "Vitamin B12", value: "2.4 mcg" },
    { label: "Taurine", value: "2000 mg" },
    { label: "Caffeine", value: "160 mg" },
  ],
};

const sachetNutrition: Nutrition = {
  servingSize: "1 stick (5 g) mixed with 250 ml water",
  rows: [
    { label: "Calories", value: "10" },
    { label: "Total fat", value: "0 g" },
    { label: "Sodium", value: "90 mg" },
    { label: "Total carbohydrate", value: "3 g" },
    { label: "Total sugars", value: "0 g", indent: true },
    { label: "Protein", value: "0 g" },
    { label: "Niacin (B3)", value: "8 mg" },
    { label: "Vitamin B6", value: "1 mg" },
    { label: "Vitamin B12", value: "1.2 mcg" },
    { label: "Taurine", value: "1000 mg" },
    { label: "Caffeine", value: "80 mg" },
  ],
};

const ingredientsSugar = (flavorBits: string, colour: string) =>
  `Carbonated water, cane sugar, citric acid, taurine, natural ${flavorBits} flavors, sodium citrate, caffeine (from green coffee beans), ${colour}, niacinamide (vitamin B3), pyridoxine hydrochloride (vitamin B6), cyanocobalamin (vitamin B12).`;

const ingredientsZero = (flavorBits: string, colour: string) =>
  `Carbonated water, erythritol, citric acid, taurine, natural ${flavorBits} flavors, sodium citrate, caffeine (from green coffee beans), ${colour}, sucralose, niacinamide (vitamin B3), pyridoxine hydrochloride (vitamin B6), cyanocobalamin (vitamin B12).`;

const ingredientsSachet = (flavorBits: string, colour: string) =>
  `Erythritol, citric acid, taurine, natural ${flavorBits} flavors, sodium citrate, caffeine (from green coffee beans), ${colour}, silicon dioxide (anti-caking), sucralose, niacinamide (vitamin B3), pyridoxine hydrochloride (vitamin B6), cyanocobalamin (vitamin B12).`;

/* ---------- Catalog ---------- */

type Seed = Omit<Product, "id" | "variants"> & { packs?: number[] };

const seeds: Seed[] = [
  {
    handle: "solar-mango",
    title: "Solar Mango",
    kind: "single",
    flavor: "solar-mango",
    flavors: ["solar-mango"],
    zeroSugar: false,
    tagline: "Sunrise in a can.",
    description:
      "Our original. Ripe mango, a tart passion fruit middle and a bright lime finish, lightly sparkling with 80 mg of caffeine per 250 ml can. Built for early starts, long drives and the last set.",
    highlights: ["80 mg caffeine per 250 ml", "Natural fruit flavors", "B-vitamins (B3, B6, B12)"],
    ingredients: ingredientsSugar("mango and passion fruit", "beta-carotene (colour)"),
    formats: ["can-250", "can-500"],
    nutrition: { "can-250": sugarCan250, "can-500": sugarCan500 },
    tags: ["bestseller", "original"],
  },
  {
    handle: "solar-mango-zero",
    title: "Solar Mango Zero Sugar",
    kind: "single",
    flavor: "solar-mango",
    flavors: ["solar-mango"],
    zeroSugar: true,
    tagline: "Same sunrise. Zero sugar.",
    description:
      "All the mango, passion fruit and lime of the original with zero sugar and 10 calories per can. Sweetened with erythritol and a touch of sucralose.",
    highlights: ["0 g sugar, 10 calories", "80 mg caffeine per 250 ml", "Sweetened with erythritol"],
    ingredients: ingredientsZero("mango and passion fruit", "beta-carotene (colour)"),
    formats: ["can-250", "can-500"],
    nutrition: { "can-250": zeroCan250, "can-500": zeroCan500 },
    tags: ["zero"],
  },
  {
    handle: "sky-rush",
    title: "Sky Rush",
    kind: "single",
    flavor: "sky-rush",
    flavors: ["sky-rush"],
    zeroSugar: false,
    tagline: "Cold air at altitude.",
    description:
      "Blue raspberry and sharp lemon with a cool hint of mint. Crisp, bright and very cold-tasting, with 80 mg of caffeine per 250 ml can.",
    highlights: ["80 mg caffeine per 250 ml", "Natural fruit flavors", "Coloured with spirulina extract"],
    ingredients: ingredientsSugar("raspberry, lemon and mint", "spirulina extract (colour)"),
    formats: ["can-250", "can-500"],
    nutrition: { "can-250": sugarCan250, "can-500": sugarCan500 },
    tags: ["bestseller"],
  },
  {
    handle: "sky-rush-zero",
    title: "Sky Rush Zero Sugar",
    kind: "single",
    flavor: "sky-rush",
    flavors: ["sky-rush"],
    zeroSugar: true,
    tagline: "Altitude, no sugar.",
    description:
      "The blue raspberry, lemon and mint of Sky Rush with zero sugar and 10 calories per can. Light, sharp, and ready for the climb.",
    highlights: ["0 g sugar, 10 calories", "80 mg caffeine per 250 ml", "Coloured with spirulina extract"],
    ingredients: ingredientsZero("raspberry, lemon and mint", "spirulina extract (colour)"),
    formats: ["can-250"],
    nutrition: { "can-250": zeroCan250 },
    tags: ["zero"],
  },
  {
    handle: "wax-melt-cherry",
    title: "Wax Melt Cherry",
    kind: "single",
    flavor: "wax-melt-cherry",
    flavors: ["wax-melt-cherry"],
    zeroSugar: false,
    tagline: "Flies close to the sun.",
    description:
      "Black cherry, a pink grapefruit snap and a warm vanilla finish. Our boldest flavor, named after the wings that famously did not make it. Ours do.",
    highlights: ["80 mg caffeine per 250 ml", "Natural fruit flavors", "Coloured with beetroot red"],
    ingredients: ingredientsSugar("cherry, grapefruit and vanilla", "beetroot red (colour)"),
    formats: ["can-250", "can-500"],
    nutrition: { "can-250": sugarCan250, "can-500": sugarCan500 },
    tags: ["new"],
  },
  {
    handle: "zero-cloud",
    title: "Zero Cloud",
    kind: "single",
    flavor: "zero-cloud",
    flavors: ["zero-cloud"],
    zeroSugar: true,
    tagline: "Weightless. Zero sugar.",
    description:
      "White peach and yuzu with a pinch of sea salt. Zero sugar, 10 calories and the lightest, cleanest taste in the range.",
    highlights: ["0 g sugar, 10 calories", "80 mg caffeine per 250 ml", "Light peach and yuzu"],
    ingredients: ingredientsZero("peach and yuzu", "no added colour"),
    formats: ["can-250", "can-500"],
    nutrition: { "can-250": zeroCan250, "can-500": zeroCan500 },
    tags: ["zero"],
  },
  {
    handle: "solar-mango-flight-sticks",
    title: "Solar Mango Flight Sticks",
    kind: "single",
    flavor: "solar-mango",
    flavors: ["solar-mango"],
    zeroSugar: true,
    tagline: "Pocket-sized sunrise.",
    description:
      "Solar Mango as a zero-sugar powder. Tear a stick, pour it into 250 ml of cold water, shake. Made for gym bags, carry-ons and desk drawers.",
    highlights: ["Mix with 250 ml water", "0 g sugar, 10 calories", "80 mg caffeine per stick"],
    ingredients: ingredientsSachet("mango and passion fruit", "beta-carotene (colour)"),
    formats: ["sachet"],
    nutrition: { sachet: sachetNutrition },
    tags: ["powder", "zero"],
  },
  {
    handle: "sky-rush-flight-sticks",
    title: "Sky Rush Flight Sticks",
    kind: "single",
    flavor: "sky-rush",
    flavors: ["sky-rush"],
    zeroSugar: true,
    tagline: "Altitude to go.",
    description:
      "Sky Rush as a zero-sugar powder stick. Blue raspberry, lemon and mint in five grams. Pour into 250 ml of cold water and shake.",
    highlights: ["Mix with 250 ml water", "0 g sugar, 10 calories", "80 mg caffeine per stick"],
    ingredients: ingredientsSachet("raspberry, lemon and mint", "spirulina extract (colour)"),
    formats: ["sachet"],
    nutrition: { sachet: sachetNutrition },
    tags: ["powder", "zero"],
  },
  {
    handle: "the-flight-pack",
    title: "The Flight Pack",
    kind: "variety",
    flavor: "solar-mango",
    flavors: ["solar-mango", "sky-rush", "wax-melt-cherry", "zero-cloud"],
    zeroSugar: false,
    tagline: "Every altitude in one box.",
    description:
      "Can't pick? Don't. The Flight Pack mixes all four flavors in equal parts: Solar Mango, Sky Rush, Wax Melt Cherry and Zero Cloud. 250 ml cans.",
    highlights: ["All four flavors", "Equal mix in every box", "Includes zero sugar Zero Cloud"],
    ingredients:
      "See each flavor for its full ingredient list. Contains Solar Mango, Sky Rush, Wax Melt Cherry (sweetened with cane sugar) and Zero Cloud (zero sugar).",
    formats: ["can-250"],
    packs: [12, 24],
    nutrition: { "can-250": sugarCan250 },
    tags: ["variety", "bestseller"],
  },
];

export const products: Product[] = seeds.map(({ packs, ...seed }, i) => ({
  ...seed,
  id: `gid://icarus/Product/${1000 + i}`,
  variants: buildVariants(seed.handle, seed.formats, packs),
}));
