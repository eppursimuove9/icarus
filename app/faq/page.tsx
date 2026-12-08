import type { Metadata } from "next";
import { faqs } from "@/data/content";
import { PageTheme } from "@/components/providers/PageTheme";
import { Accordion } from "@/components/ui/Accordion";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "FAQ: caffeine, ingredients and orders",
  description:
    "Answers about Icarus energy drinks: how much caffeine is in each can (80 mg per 250 ml), who shouldn't drink it, zero sugar options, formats, Flight Sticks and orders.",
  alternates: { canonical: "/faq" },
  openGraph: { url: "/faq", title: "FAQ — Icarus Energy" },
};

const groups = ["Product", "Orders", "Brand"] as const;

export default function FaqPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ];
  return (
    <>
      <PageTheme />
      <JsonLd data={[faqJsonLd(faqs), breadcrumbJsonLd(crumbs)]} />
      <section className="px-4 pb-24 pt-[calc(var(--header-h)+2rem)] md:px-8">
        <div className="mx-auto max-w-[1400px]">
          <Breadcrumbs items={crumbs} />
          <SplitReveal as="h1" type="chars" immediate className="mt-6 font-display text-giant">
            Questions, answered
          </SplitReveal>
          <p className="mt-6 max-w-2xl text-lg">
            The short version: 80 mg of caffeine per 250 ml can, zero sugar options, no health promises. The long version is below.
          </p>

          <div className="mt-16 space-y-16">
            {groups.map((g) => (
              <section key={g} aria-labelledby={`faq-${g}`} className="grid gap-6 md:grid-cols-[14rem_1fr]">
                <h2 id={`faq-${g}`} className="font-display text-4xl md:sticky md:top-[calc(var(--header-h)+1rem)] md:self-start">
                  {g}
                </h2>
                <Accordion items={faqs.filter((f) => f.group === g).map(({ q, a }) => ({ q, a }))} />
              </section>
            ))}
          </div>

          <div className="mt-20 flex flex-col items-start gap-6 rounded-[2rem] bg-theme-fg p-8 text-theme-bg md:flex-row md:items-center md:justify-between md:p-12">
            <p className="font-display text-big">Still curious?</p>
            <TransitionLink href="/contact" className="rounded-full bg-theme-bg px-7 py-4 text-sm font-bold uppercase tracking-wider text-theme-fg focus-inverse">
              Contact us
            </TransitionLink>
          </div>
        </div>
      </section>
    </>
  );
}
