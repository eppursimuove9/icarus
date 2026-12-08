import { site } from "@/lib/site";
import type { Product } from "@/data/products";
import { formatLabels } from "@/data/products";
import { getFlavor } from "@/data/flavors";
import type { Faq } from "@/data/content";

const abs = (path: string) => `${site.url}${path}`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#organization"),
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: abs("/icon.svg"),
    slogan: site.tagline,
    description: `${site.description} ${site.fictionNotice}`,
    foundingDate: site.founded,
    email: site.email,
    address: { "@type": "PostalAddress", addressLocality: "Los Angeles", addressRegion: "CA", addressCountry: "US" },
    sameAs: [site.social.instagram, site.social.tiktok],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    name: site.name,
    url: site.url,
    inLanguage: "en",
    publisher: { "@id": abs("/#organization") },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/** ProductGroup with one Product per variant (format × pack). */
export function productJsonLd(product: Product) {
  const flavor = getFlavor(product.flavor);
  const url = abs(`/products/${product.handle}`);
  const image = abs(`/products/${product.handle}/opengraph-image`);
  return {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    "@id": `${url}#product`,
    name: `Icarus ${product.title} Energy Drink`,
    description: product.description,
    url,
    image,
    brand: { "@type": "Brand", name: site.name },
    productGroupID: product.handle,
    category: "Food, Beverages & Tobacco > Beverages > Energy Drinks",
    variesBy: ["https://schema.org/size"],
    additionalProperty: [
      { "@type": "PropertyValue", name: "Flavor", value: product.kind === "variety" ? "Variety" : flavor.name },
      { "@type": "PropertyValue", name: "Caffeine", value: "80 mg per 250 ml (32 mg/100 ml)" },
      { "@type": "PropertyValue", name: "Sugar", value: product.zeroSugar ? "Zero sugar" : "Contains sugar" },
    ],
    hasVariant: product.variants.map((v) => ({
      "@type": "Product",
      "@id": `${url}#${v.id}`,
      sku: v.sku,
      name: `Icarus ${product.title} — ${v.title}`,
      size: `${formatLabels[v.format]}, ${v.pack} units`,
      image,
      offers: {
        "@type": "Offer",
        url: `${url}?variant=${encodeURIComponent(v.id)}`,
        price: v.price.amount,
        priceCurrency: v.price.currencyCode,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@id": abs("/#organization") },
      },
    })),
  };
}

export function itemListJsonLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(`/products/${p.handle}`),
      name: p.title,
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
