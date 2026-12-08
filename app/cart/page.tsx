import type { Metadata } from "next";
import { CartPageView } from "@/components/cart/CartPageView";
import { PageTheme } from "@/components/providers/PageTheme";
import { SplitReveal } from "@/components/ui/SplitReveal";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review the Icarus energy drinks in your cart.",
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <PageTheme />
      <section className="px-4 pb-24 pt-[calc(var(--header-h)+2rem)] md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <SplitReveal as="h1" type="chars" immediate className="mb-10 font-display text-giant">
            Your cart
          </SplitReveal>
          <CartPageView />
        </div>
      </section>
    </>
  );
}
