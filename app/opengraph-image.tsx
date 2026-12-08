import { renderOg, ogSize } from "@/lib/og";
import { flavors } from "@/data/flavors";

export const alt = "Icarus Energy: four energy drink cans in mango, blue, cherry and white";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    kicker: "Fly higher · Burn brighter",
    title: "Icarus Energy",
    subtitle: "Real fruit, 80 mg caffeine per 250 ml, zero sugar options.",
    theme: flavors[0].theme,
    cans: flavors.map((f) => ({ c: f.can, name: f.name })),
  });
}
