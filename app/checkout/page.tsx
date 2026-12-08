import type { Metadata } from "next";
import { CheckoutView } from "@/components/cart/CheckoutView";
import { PageTheme } from "@/components/providers/PageTheme";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Checkout (demo)",
  description: site.demoNotice,
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageTheme />
      <div role="note" className="mt-[var(--header-h)] bg-theme-fg px-4 py-3 text-center text-sm font-bold uppercase tracking-wider text-theme-bg">
        {site.demoNotice}
      </div>
      <section className="px-4 pb-24 pt-10 md:px-8">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="mb-10 font-display text-giant">Checkout</h1>
          <CheckoutView />
        </div>
      </section>
    </>
  );
}
