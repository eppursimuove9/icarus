import type { Metadata } from "next";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { MeltingZero, NotFoundScene } from "@/components/NotFoundScene";
import { PageTheme } from "@/components/providers/PageTheme";
import { nightTheme } from "@/data/flavors";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageTheme theme={nightTheme} />
      <section className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink px-4 pb-16 pt-[calc(var(--header-h)+2rem)] text-center text-cream">
        <NotFoundScene />
        <p className="font-display text-[38vw] leading-[0.8] md:text-[26vw]" aria-hidden="true">
          <span className="inline-block overflow-hidden align-bottom">
            <span data-digit className="inline-block">4</span>
          </span>
          <span className="inline-block overflow-hidden align-bottom">
            <span data-digit className="inline-block"><MeltingZero /></span>
          </span>
          <span className="inline-block overflow-hidden align-bottom">
            <span data-digit className="inline-block">4</span>
          </span>
        </p>
        <h1 className="mt-6 font-display text-big">You flew too close to the sun.</h1>
        <p className="mt-4 max-w-md text-lg text-cream/85">
          The wax melted and this page fell into the sea. Let&apos;s get you back to a safe altitude.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <TransitionLink href="/" className="rounded-full bg-cream px-7 py-4 text-sm font-bold uppercase tracking-wider text-ink" style={{ outlineColor: "#fff4e6" }}>
            Back to home
          </TransitionLink>
          <TransitionLink href="/shop" className="rounded-full border-2 border-cream px-7 py-4 text-sm font-bold uppercase tracking-wider" style={{ outlineColor: "#fff4e6" }}>
            Shop flavors
          </TransitionLink>
        </div>
      </section>
    </>
  );
}
