import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TickerStrip } from "@/components/home/TickerStrip";
import { FlavorsSection } from "@/components/home/FlavorsSection";
import { Benefits } from "@/components/home/Benefits";
import { Formats } from "@/components/home/Formats";
import { Lifestyle } from "@/components/home/Lifestyle";
import { Reviews } from "@/components/home/Reviews";
import { FindUs } from "@/components/home/FindUs";
import { Newsletter } from "@/components/home/Newsletter";
import { PageTheme } from "@/components/providers/PageTheme";
import { getFlavor } from "@/data/flavors";
import { JsonLd } from "@/components/ui/JsonLd";
import { itemListJsonLd } from "@/lib/jsonld";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: { absolute: "Icarus Energy — Fly higher. Burn brighter." },
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const products = await getProducts();
  return (
    <>
      <PageTheme theme={getFlavor("solar-mango").theme} />
      <JsonLd data={itemListJsonLd(products)} />
      <Hero />
      <TickerStrip />
      <FlavorsSection />
      <Benefits />
      <Formats />
      <Lifestyle />
      <Reviews />
      <TickerStrip reverse />
      <FindUs />
      <Newsletter />
    </>
  );
}
