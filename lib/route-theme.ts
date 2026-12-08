import { defaultTheme, getFlavor, nightTheme, type FlavorTheme } from "@/data/flavors";
import { products } from "@/data/products";

/** Theme a route starts with, used to server-render the right colors. */
export function themeForPath(pathname: string): FlavorTheme {
  if (pathname === "/") return getFlavor("solar-mango").theme;
  if (pathname === "/about") return nightTheme;
  const match = pathname.match(/^\/products\/([^/]+)/);
  if (match) {
    const product = products.find((p) => p.handle === match[1]);
    if (product) return getFlavor(product.flavor).theme;
  }
  return defaultTheme;
}
