# Icarus — Burn Bright

A concept e-commerce storefront for **Icarus**, a fictional energy drink brand built around the myth of the boy who flew too close to the sun. Four flavours, cans in 250 ml and 500 ml, zero-sugar editions and powder sachets, sold in packs of 4, 12 and 24.

The site recolours itself per flavour as you scroll, opens with a preloader, moves between pages through a curtain and spins a 3D can over a rotating typographic sun. It still scores 95+ on mobile Lighthouse.

> **Portfolio demo.** Icarus is a fictional brand. No real orders or payments are processed. The checkout is a simulation and never asks for payment details.

---

## Highlights

- **A recolour per flavour.** The page tweens three root CSS variables (`--theme-bg`, `--theme-fg`, `--theme-accent`) with GSAP. The pinned flavour section snaps to each flavour and repaints the whole UI, header and cursor included.
- **Motion.** The home page has:
  - a preloader (shown once per session);
  - split-text reveals;
  - parallax;
  - marquees that react to scroll velocity;
  - magnetic buttons;
  - a cursor tinted with the current flavour;
  - an add-to-cart animation that flies the item to the cart;
  - curtain transitions between pages, built on Next's `Link` `onNavigate`.
- **3D can.** The can is built with React Three Fiber, and its label is drawn at runtime on a `CanvasTexture`. It is lazy-loaded only on desktop, with a fine pointer and WebGL available, and only after the page is idle; every other device gets an SVG can. The render loop pauses when the can is off-screen.
- **Reduced motion respected.** With `prefers-reduced-motion`, the preloader, smooth scrolling, pinning and scrubbed animation are skipped. All content stays visible and usable.
- **Complete store flow:**
  - a shop with filters (flavour, format, zero sugar) synced to the URL and animated with GSAP Flip;
  - product pages with a gallery, format and pack selectors, a nutrition table and related products;
  - a cart in both a drawer and a full page, persisted in `localStorage`;
  - a demo checkout with validation.
- **Content pages.** About / Our story has a myth scene scrubbed by the scroll. FAQ uses an accessible accordion and Contact has a form. The 404 page says the visitor *flew too close to the sun*.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components, partial prefetching), React 19, TypeScript |
| Styling | Tailwind CSS v4 (`@theme` tokens bound to CSS variables), `next/font` (Anton + DM Sans) |
| Motion | GSAP 3 (ScrollTrigger, SplitText, Flip) with `@gsap/react`, Lenis smooth scroll on the GSAP ticker |
| 3D | three.js + `@react-three/fiber`, loaded on demand |
| Images | `next/image` (AVIF/WebP), Unsplash photography, original SVG product art |
| Deploy | Vercel, Git integration (each push to `main` deploys) |

## Architecture

```
app/                 Routes, metadata, OG images, sitemap, robots, manifest, llms.txt
components/
  home/              Hero, flavours, benefits, formats, lifestyle, reviews, find us, newsletter
  product/           Shop view + filters, product card, product detail
  cart/              Drawer, cart page, checkout, shared line items
  layout/            Header, footer, preloader, cursor, logo
  providers/         Smooth scroll, page transitions, theme
  three/             3D can + runtime label texture
  art/               SVG can / pack / sachet art
  ui/                Reveal, SplitReveal, Marquee, Magnetic, TransitionLink, Accordion…
data/                Flavours, products, reviews, stockists, FAQs (local content)
lib/                 Data access, cart store, theme engine, GSAP setup, JSON-LD builders
```

### Data layer, ready for headless Shopify

Components never import product data directly. They go through `lib/products.ts`, an async API: `getProducts(filters)`, `getProduct(handle)`, `getProductHandles()` and `getRelatedProducts()`.

The data follows Storefront API conventions:

- products have a `handle` and `variants`;
- each variant has `selectedOptions`;
- prices are `{ amount, currencyCode }`.

To connect a real Shopify store, replace the bodies of those functions with Storefront GraphQL queries. The pages and components stay as they are. The cart stores only variant ids and quantities, so it maps onto a Shopify Cart.

### Cart

A small external store, `lib/cart-store.ts`, read through `useSyncExternalStore` and persisted to `localStorage` (`icarus-cart-v1`). It handles quantities (capped per line), subtotals, free shipping over $40 and the open/closed state of the drawer. It does not depend on any state library.

### Theme engine

`ThemeStyle` renders the right theme on the server for each route, so the first paint never flashes the wrong colours. After that, `applyTheme()` tweens the variables (and the `theme-color` meta tag). Sections can temporarily override the page's base theme and restore it when you scroll past them.

### Performance strategy

- Server components by default; client code only where something moves or holds state.
- The 3D bundle is never loaded on mobile, and on desktop it loads only after the page is idle.
- Each section starts its own ScrollTrigger setup from `requestIdleCallback`. Text reveals wait until their section is near the viewport, which keeps main-thread work on load low (TBT).
- The preloader shows only on the home page and only once per session. An inline script hides it before paint on later visits.
- Fonts are self-hosted through `next/font`, and images are served as AVIF/WebP with explicit `sizes`.

## SEO & GEO

- Per-page metadata, canonical URLs, Open Graph and Twitter cards.
- OG images generated with `next/og`, including one per product.
- `sitemap.xml`, `robots.txt` (cart and checkout are excluded and `noindex`) and a web manifest.
- JSON-LD:
  - `Organization` and `WebSite`;
  - `ProductGroup` with each variant under `hasVariant` (offers, GTIN-free SKUs);
  - `BreadcrumbList`, `ItemList`, `FAQPage`, `AboutPage`, `ContactPage`.
- `/llms.txt` and `/llms-full.txt`, generated from the same data layer so that AI assistants get a clean summary of the brand, products and policies.
- Reviews are illustrative, so they are deliberately **not** marked up as `Review`/`AggregateRating`.

## Accessibility

- Semantic landmarks, a skip link and a logical heading order.
- Visible focus styles on every interactive element.
- Keyboard support throughout: the menu, the flavour tabs, the radio groups and the accordion all work from the keyboard. The cart drawer is a dialog that traps focus and closes on Escape.
- AA colour contrast in every flavour theme.
- Alt text on all imagery, and touch targets of at least 24 px.
- A reduced-motion mode, as described under Highlights.

## Lighthouse (mobile, production build)

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 97 | 100 | 100 | 100 |
| `/shop` | 99 | 100 | 100 | 100 |
| `/products/solar-mango` | 97 | 100 | 100 | 100 |
| `/products/the-flight-pack` | 100 | 100 | 100 | 100 |
| `/about` | 99 | 100 | 100 | 100 |
| `/faq` | 97 | 100 | 100 | 100 |
| `/contact` | 99 | 100 | 100 | 100 |
| `/cart`, `/checkout` | 100 | 100 | 100 | 66* |

\* Cart and checkout are intentionally `noindex`, and Lighthouse's SEO audit penalises pages that block indexing.

## Getting started

Requires Node.js 20.9+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

### Environment

No environment variables are required. To set the canonical URL explicitly, add:

```
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

Without it, the site falls back to Vercel's `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL`, and to `localhost` in development.

## Deploying to Vercel

1. Import the GitHub repository into Vercel. The framework preset is detected automatically.
2. Deploy. Every push to `main` then publishes a new production build to the `.vercel.app` URL.

## Content & safety notes

- Each product carries a caffeine notice: *not recommended for children, pregnant or breastfeeding women, or people sensitive to caffeine*. The copy makes no health claims.
- Names, reviews, stockists, prices and nutrition values are fictional.

## Credits

- Photography from [Unsplash](https://unsplash.com) under the Unsplash License. Photo IDs:
  - surf `1502680390469-be75c86b636f`
  - skate `1520045892732-304bc3ac5d8e`
  - climb `1522163182402-834f871fd851`
  - above the clouds `1506905925346-21bda4d32df4`
  - sunset `1495616811223-4d98c6e9c869`
  - stairs `1476480862126-209bfaa8edc8`
  - night sky `1419242902214-272b3f66ee7a`
  - runner `1486218119243-13883505764c`
- Fonts: Anton and DM Sans (SIL Open Font License), via Google Fonts.
- The can, pack and sachet art, the logo and all copy are original to this project.

---

Icarus is a fictional brand created for a portfolio. Any resemblance to real products is coincidental.
