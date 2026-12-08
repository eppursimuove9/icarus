import type { Metadata, Viewport } from "next";
import { Anton, DM_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Cursor } from "@/components/layout/Cursor";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { PageTransitionProvider } from "@/components/providers/PageTransition";
import { JsonLd } from "@/components/ui/JsonLd";
import { ThemeStyle } from "@/components/providers/ThemeStyle";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { PRELOADER_KEY } from "@/lib/constants";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Icarus Energy — Fly higher. Burn brighter.",
    template: "%s — Icarus Energy",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "energy drink",
    "zero sugar energy drink",
    "caffeine",
    "mango energy drink",
    "energy drink powder sticks",
    "Icarus energy",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Icarus Energy",
    locale: "en_US",
    url: "/",
    title: "Icarus Energy — Fly higher. Burn brighter.",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Icarus Energy — Fly higher. Burn brighter.",
    description: site.description,
  },
  robots: { index: true, follow: true },
  category: "food & drink",
};

export const viewport: Viewport = {
  themeColor: "#FFF4E6",
  width: "device-width",
  initialScale: 1,
};

// Runs before paint: skip the preloader for return visits in the same session.
const preloaderScript = `try{if(sessionStorage.getItem("${PRELOADER_KEY}"))document.documentElement.classList.add("preloaded")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <ThemeStyle />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <PageTransitionProvider>
          <Preloader />
          <SmoothScroll />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <Cursor />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
