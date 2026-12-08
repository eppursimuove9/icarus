import { renderOg, ogSize } from "@/lib/og";
import { getFlavor } from "@/data/flavors";
import { getProduct, getProductHandles, formatMoney, getPriceRange } from "@/lib/products";

export const alt = "Icarus energy drink product image";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const handles = await getProductHandles();
  return handles.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  const flavor = getFlavor(product?.flavor ?? "solar-mango");
  const zero = !!product?.zeroSugar && flavor.id !== "zero-cloud";
  const cans =
    product?.kind === "variety"
      ? product.flavors.map((id) => ({ c: getFlavor(id).can, name: getFlavor(id).name }))
      : [{ c: zero ? flavor.zeroCan : flavor.can, name: flavor.name }];
  return renderOg({
    kicker: product?.zeroSugar ? "Zero sugar · 80 mg caffeine" : "80 mg caffeine · Real fruit",
    title: product?.title ?? "Icarus",
    subtitle: product ? `${product.tagline} From ${formatMoney(getPriceRange(product).min)}.` : "",
    theme: flavor.theme,
    cans,
  });
}
