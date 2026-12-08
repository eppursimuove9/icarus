import { TransitionLink } from "@/components/ui/TransitionLink";
import { LogoMark } from "./Logo";
import { site } from "@/lib/site";
import { flavors } from "@/data/flavors";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All products" },
      { href: "/shop?zero=1", label: "Zero sugar" },
      { href: "/shop?format=sachet", label: "Flight Sticks" },
      { href: "/products/the-flight-pack", label: "Variety pack" },
    ],
  },
  {
    title: "Flavors",
    links: flavors.map((f) => ({ href: `/products/${f.id}`, label: f.name })),
  },
  {
    title: "Icarus",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
      { href: "/cart", label: "Cart" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-cream/15 bg-ink text-cream">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <LogoMark className="h-14 w-14 text-sun" />
            <p className="mt-6 max-w-sm text-lg leading-snug">
              {site.tagline} A bold energy drink with 80 mg of caffeine per 250 ml can, and nothing hidden on the label.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-sun">{col.title}</h2>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <TransitionLink
                      href={l.href}
                      className="focus-inverse inline-block py-0.5 text-cream/85 underline-offset-4 transition-colors hover:text-cream hover:underline"
                      style={{ outlineColor: "#fff4e6" }}
                    >
                      {l.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 grid gap-6 border-t border-cream/20 pt-8 text-sm text-cream/80 md:grid-cols-2">
          <p>
            <strong className="text-cream">Caffeine notice.</strong> {site.caffeineWarning}
          </p>
          <p>
            <strong className="text-cream">About this site.</strong> {site.fictionNotice} {site.demoNotice} Lifestyle photos from{" "}
            <a href="https://unsplash.com/license" className="underline underline-offset-4 hover:text-cream" style={{ outlineColor: "#fff4e6" }}>
              Unsplash
            </a>
            ; can and pack artwork is original.
          </p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display text-[27vw] leading-[0.75] text-cream"
      >
        Icarus
      </p>
      <div className="mx-auto flex max-w-[1600px] flex-wrap justify-between gap-2 px-5 py-6 text-xs uppercase tracking-widest text-cream/70 md:px-8">
        <span>© {site.founded}–2026 {site.legalName}</span>
        <span>Designed &amp; built as a portfolio project</span>
      </div>
    </footer>
  );
}
