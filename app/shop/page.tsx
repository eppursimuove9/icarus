import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/products";
import { ShopView, ShopViewFromUrl } from "@/components/product/ShopView";
import { PageTheme } from "@/components/providers/PageTheme";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Shop energy drinks",
  description:
    "Shop Icarus energy drinks: Solar Mango, Sky Rush, Wax Melt Cherry and Zero Cloud in 250 ml and 500 ml cans, 4, 12 and 24 packs, zero sugar editions and Flight Stick powders.",
  alternates: { canonical: "/shop" },
  openGraph: { url: "/shop", title: "Shop Icarus energy drinks" },
};

export default async function ShopPage() {
  const products = await getProducts();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ];
  return (
    <>
      <PageTheme />
      <JsonLd data={[breadcrumbJsonLd(crumbs), itemListJsonLd(products)]} />
      <section className="px-4 pb-24 pt-[calc(var(--header-h)+2rem)] md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6 pb-10">
            <SplitReveal as="h1" type="chars" immediate className="font-display text-giant">
              Shop all
            </SplitReveal>
            <p className="max-w-md text-lg">
              Four flavors, two can sizes, zero sugar editions and powder sticks. Every can lists its caffeine: 80 mg per 250 ml.
            </p>
          </div>
          <Suspense fallback={<ShopView products={products} />}>
            <ShopViewFromUrl products={products} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
