/**
 * Flavor definitions. Each flavor owns a full-page theme: when a flavor is
 * "active" (hero switcher, flavor scroll section, product page) the whole site
 * re-skins to these colors. All bg/fg pairs pass WCAG AA for large and body text.
 */
export type FlavorId =
  | "solar-mango"
  | "sky-rush"
  | "wax-melt-cherry"
  | "zero-cloud";

export type FlavorTheme = {
  /** Page background */
  bg: string;
  /** Page text color (AA on bg) */
  fg: string;
  /** Secondary highlight used for details on the flavor background */
  accent: string;
};

export type CanPalette = {
  body: string;
  deep: string;
  sun: string;
  ink: string;
  wing: string;
};

export type Flavor = {
  id: FlavorId;
  name: string;
  /** One-word label used in tight spaces */
  short: string;
  tagline: string;
  notes: string[];
  description: string;
  theme: FlavorTheme;
  can: CanPalette;
  /** Palette for the black "Zero Sugar" edition of this flavor */
  zeroCan: CanPalette;
};

export const flavors: Flavor[] = [
  {
    id: "solar-mango",
    name: "Solar Mango",
    short: "Mango",
    tagline: "Sunrise in a can.",
    notes: ["Ripe mango", "Passion fruit", "Lime zest"],
    description:
      "Juicy Alphonso-style mango, a tart passion fruit middle and a bright lime finish. Our first flavor and the one that started the climb.",
    theme: { bg: "#FF7A00", fg: "#0A0A0A", accent: "#FFC83D" },
    can: {
      body: "#FF7A00",
      deep: "#B93A00",
      sun: "#FFC83D",
      ink: "#0A0A0A",
      wing: "#FFF4E6",
    },
    zeroCan: {
      body: "#111111",
      deep: "#FF7A00",
      sun: "#FF7A00",
      ink: "#FFF4E6",
      wing: "#FFC83D",
    },
  },
  {
    id: "sky-rush",
    name: "Sky Rush",
    short: "Sky",
    tagline: "Cold air at altitude.",
    notes: ["Blue raspberry", "Lemon", "A hint of mint"],
    description:
      "Electric blue raspberry cut with sharp lemon and a cool, barely-there mint lift. Tastes like the first breath above the clouds.",
    theme: { bg: "#2EC5FF", fg: "#0A0A0A", accent: "#FFF14A" },
    can: {
      body: "#2EC5FF",
      deep: "#0B5E8E",
      sun: "#FFF14A",
      ink: "#0A0A0A",
      wing: "#FFFFFF",
    },
    zeroCan: {
      body: "#111111",
      deep: "#2EC5FF",
      sun: "#2EC5FF",
      ink: "#FFFFFF",
      wing: "#FFF14A",
    },
  },
  {
    id: "wax-melt-cherry",
    name: "Wax Melt Cherry",
    short: "Cherry",
    tagline: "Flies close to the sun.",
    notes: ["Black cherry", "Pink grapefruit", "Warm vanilla"],
    description:
      "Deep black cherry, a pink grapefruit snap and a soft vanilla finish that melts in like warm wax. Bold, a little reckless, very good.",
    theme: { bg: "#FF2E63", fg: "#0A0A0A", accent: "#FFD6E0" },
    can: {
      body: "#FF2E63",
      deep: "#8A0F33",
      sun: "#FFC83D",
      ink: "#0A0A0A",
      wing: "#FFF4E6",
    },
    zeroCan: {
      body: "#111111",
      deep: "#FF2E63",
      sun: "#FF2E63",
      ink: "#FFF4E6",
      wing: "#FFD6E0",
    },
  },
  {
    id: "zero-cloud",
    name: "Zero Cloud",
    short: "Cloud",
    tagline: "Weightless. Zero sugar.",
    notes: ["White peach", "Yuzu", "Sea salt"],
    description:
      "White peach and yuzu with a pinch of sea salt. Zero sugar, zero heaviness: the lightest thing we make, built for long flights.",
    theme: { bg: "#E9F1FF", fg: "#0B1A3A", accent: "#2E5BFF" },
    can: {
      body: "#F4F8FF",
      deep: "#2E5BFF",
      sun: "#FFC83D",
      ink: "#0B1A3A",
      wing: "#2E5BFF",
    },
    zeroCan: {
      body: "#F4F8FF",
      deep: "#2E5BFF",
      sun: "#FFC83D",
      ink: "#0B1A3A",
      wing: "#2E5BFF",
    },
  },
];

export const defaultTheme: FlavorTheme = {
  bg: "#FFF4E6",
  fg: "#0A0A0A",
  accent: "#FF7A00",
};

/** Dark theme used by the story and 404 pages. */
export const nightTheme: FlavorTheme = {
  bg: "#0A0A0A",
  fg: "#FFF4E6",
  accent: "#FF7A00",
};

export function getFlavor(id: FlavorId): Flavor {
  const flavor = flavors.find((f) => f.id === id);
  if (!flavor) throw new Error(`Unknown flavor: ${id}`);
  return flavor;
}
