import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getProducts } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const now = new Date("2026-12-08");
  const pages = ["", "/shop", "/about", "/faq", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const productPages = products.map((p) => ({
    url: `${site.url}/products/${p.handle}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
    images: [`${site.url}/products/${p.handle}/opengraph-image`],
  }));
  return [...pages, ...productPages];
}
