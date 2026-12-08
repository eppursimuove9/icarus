import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProductHandles, getRelatedProducts, formatMoney, getPriceRange } from "@/lib/products";
import { formatLabels } from "@/data/products";
import { getFlavor } from "@/data/flavors";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/product/ProductCard";
import { PageTheme } from "@/components/providers/PageTheme";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const handles = await getProductHandles();
  return handles.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  const { min } = getPriceRange(product);
  const description = `${product.title} by Icarus: ${product.tagline} ${product.description.split(". ")[0]}. From ${formatMoney(min)}. 80 mg caffeine per 250 ml${product.zeroSugar ? ", zero sugar" : ""}.`;
  return {
    title: `${product.title} energy drink`,
    description,
    alternates: { canonical: `/products/${product.handle}` },
    openGraph: { url: `/products/${product.handle}`, title: `Icarus ${product.title}`, description, type: "website" },
    twitter: { title: `Icarus ${product.title}`, description },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product.handle, 4);
  const flavor = getFlavor(product.flavor);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: product.title, path: `/products/${product.handle}` },
  ];

  return (
    <>
      <PageTheme theme={flavor.theme} />
      <JsonLd data={[productJsonLd(product), breadcrumbJsonLd(crumbs)]} />

      <section className="px-4 pb-20 pt-[calc(var(--header-h)+1.5rem)] md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6">
            <ProductDetail product={product} />
          </div>
        </div>
      </section>

      <section aria-labelledby="details-title" className="bg-theme-fg px-4 py-20 text-theme-bg md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-2">
          <div>
            <SplitReveal as="h2" id="details-title" className="font-display text-huge">
              The label, in full.
            </SplitReveal>
            <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.25em]">Ingredients</h3>
            <p className="mt-3 text-lg leading-relaxed">{product.ingredients}</p>
            <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.25em]">Tasting notes</h3>
            <p className="mt-3 text-lg leading-relaxed">
              {product.kind === "variety" ? "Mango, blue raspberry, black cherry and white peach." : flavor.notes.join(", ")}.
            </p>
            <aside aria-label="Caffeine warning" className="mt-10 rounded-[1.5rem] border-2 border-dashed border-current p-6 text-sm leading-relaxed">
              <strong className="block font-display text-2xl">Know your limits.</strong>
              <span className="mt-2 block">{site.caffeineWarning}</span>
            </aside>
          </div>

          <div className="space-y-8">
            {product.formats.map((f) => {
              const n = product.nutrition[f];
              if (!n) return null;
              return (
                <Reveal key={f}>
                  <div className="overflow-hidden rounded-[1.5rem] bg-theme-bg text-theme-fg">
                  <table className="w-full border-collapse text-left">
                    <caption className="px-6 pt-6 text-left">
                      <span className="block font-display text-4xl">Nutrition facts</span>
                      <span className="mt-1 block text-sm font-bold">
                        {formatLabels[f]} · per serving: {n.servingSize}
                      </span>
                    </caption>
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">Nutrient</th>
                        <th scope="col">Amount per serving</th>
                      </tr>
                    </thead>
                    <tbody>
                      {n.rows.map((row) => (
                        <tr key={row.label} className="border-t border-current/20">
                          <th scope="row" className={`px-6 py-2.5 font-medium ${row.indent ? "pl-10" : "font-bold"}`}>
                            {row.label}
                          </th>
                          <td className="px-6 py-2.5 text-right font-bold tabular-nums">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-current">
                        <td colSpan={2} className="px-6 py-4 text-xs">
                          Sample values for a fictional product, shown for design purposes.
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="related-title" className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <SplitReveal as="h2" id="related-title" className="font-display text-huge">
            Keep climbing.
          </SplitReveal>
          <Reveal as="ul" stagger={0.08} className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.handle} className="flex">
                <ProductCard product={p} />
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
