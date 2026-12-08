function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Icarus",
  legalName: "Icarus Energy Co. (fictional)",
  url: resolveSiteUrl().replace(/\/$/, ""),
  tagline: "Fly higher. Burn brighter.",
  description:
    "Icarus is a bold energy drink with 80 mg of caffeine per 250 ml can, in four fruit-forward flavors, zero sugar options, 500 ml cans and powder sticks.",
  email: "hello@icarus.example",
  location: "Los Angeles, California",
  founded: "2024",
  demoNotice: "Portfolio demo — no real orders or payments are processed.",
  fictionNotice:
    "Icarus is a fictional brand created for a web development portfolio. Products, prices, reviews and stockists are sample content.",
  caffeineWarning:
    "High caffeine content (32 mg/100 ml). Not recommended for children, pregnant or breastfeeding women, or people sensitive to caffeine. Do not mix with alcohol. Enjoy as part of a varied, balanced diet and a healthy lifestyle.",
  freeShippingThreshold: 40,
  social: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
  },
};

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/#flavors", label: "Flavors" },
  { href: "/about", label: "Our story" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
