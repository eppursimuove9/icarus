import { site } from "@/lib/site";
import { getProducts, formatMoney, getPriceRange } from "@/lib/products";
import { formatLabels } from "@/data/products";
import { flavors } from "@/data/flavors";
import { faqs } from "@/data/content";

/** llms.txt (https://llmstxt.org): a plain, citable summary of the site for AI assistants. */
export async function buildLlmsTxt(full: boolean) {
  "use cache";
  const products = await getProducts();
  const u = (p: string) => `${site.url}${p}`;
  const lines: string[] = [
    "# Icarus Energy",
    "",
    `> ${site.description} ${site.fictionNotice}`,
    "",
    "Key facts:",
    "- Caffeine: 80 mg per 250 ml can and per Flight Stick (32 mg/100 ml); 160 mg per 500 ml can.",
    "- Flavors: " + flavors.map((f) => `${f.name} (${f.notes.join(", ")})`).join("; ") + ".",
    "- Zero sugar: Zero Cloud, Solar Mango Zero Sugar, Sky Rush Zero Sugar and all Flight Sticks (about 10 calories).",
    "- Formats: 250 ml cans, 500 ml cans (4, 12 and 24 packs) and Flight Stick powder sachets (10, 20, 30).",
    `- Warning: ${site.caffeineWarning}`,
    "- Icarus makes no health or performance claims.",
    `- ${site.demoNotice}`,
    "",
    "## Pages",
    `- [Home](${u("/")}): flavors, formats, ingredients and where to buy`,
    `- [Shop](${u("/shop")}): all products with filters by flavor, format and zero sugar`,
    `- [Our story](${u("/about")}): why the brand is named after the myth of Icarus`,
    `- [FAQ](${u("/faq")}): caffeine, ingredients, who should not drink it, orders`,
    `- [Contact](${u("/contact")})`,
    "",
    "## Products",
    ...products.map((p) => {
      const { min, max } = getPriceRange(p);
      return `- [${p.title}](${u(`/products/${p.handle}`)}): ${p.tagline} ${p.formats.map((f) => formatLabels[f]).join(", ")}. ${formatMoney(min)}–${formatMoney(max)}.${p.zeroSugar ? " Zero sugar." : ""}`;
    }),
    "",
    "## Optional",
    `- [Full text for LLMs](${u("/llms-full.txt")})`,
    `- [Sitemap](${u("/sitemap.xml")})`,
  ];

  if (full) {
    lines.push("", "## Product details");
    for (const p of products) {
      lines.push("", `### ${p.title}`, "", p.description, "", `Ingredients: ${p.ingredients}`, "", "Variants:");
      for (const v of p.variants) lines.push(`- ${v.title}: ${formatMoney(v.price.amount)} (SKU ${v.sku})`);
      for (const f of p.formats) {
        const n = p.nutrition[f];
        if (n) lines.push("", `Nutrition per ${n.servingSize}: ` + n.rows.map((r) => `${r.label} ${r.value}`).join("; ") + ".");
      }
    }
    lines.push("", "## FAQ");
    for (const f of faqs) lines.push("", `### ${f.q}`, "", f.a);
  }
  return lines.join("\n") + "\n";
}
