import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Icarus Energy",
    short_name: "Icarus",
    description: "Fly higher. Burn brighter. Energy drinks with real fruit and 80 mg caffeine per 250 ml.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF4E6",
    theme_color: "#FF7A00",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
