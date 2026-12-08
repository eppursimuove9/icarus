import type { Metadata } from "next";
import { PageTheme } from "@/components/providers/PageTheme";
import { ContactForm } from "@/components/ContactForm";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { faqs } from "@/data/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Icarus Energy: general questions, wholesale and stockists, press and collaborations.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact — Icarus Energy" },
};

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];
  const quick = faqs.slice(0, 3);
  return (
    <>
      <PageTheme />
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact Icarus Energy", url: `${site.url}/contact` },
        ]}
      />
      <section className="px-4 pb-24 pt-[calc(var(--header-h)+2rem)] md:px-8">
        <div className="mx-auto max-w-[1400px]">
          <Breadcrumbs items={crumbs} />
          <SplitReveal as="h1" type="chars" immediate className="mt-6 font-display text-giant">
            Say hello
          </SplitReveal>
          <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-16 lg:grid-cols-[1.4fr_1fr]">
            <ContactForm />
            <aside className="space-y-10">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.25em]">Email</h2>
                <p className="mt-2 break-words font-display text-3xl sm:text-4xl">{site.email}</p>
                <p className="mt-1 text-sm opacity-80">Demo address for a fictional brand.</p>
              </div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.25em]">Base</h2>
                <p className="mt-2 text-lg">{site.location}</p>
              </div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.25em]">Quick answers</h2>
                <ul className="mt-3 space-y-4">
                  {quick.map((f) => (
                    <li key={f.q}>
                      <p className="font-bold">{f.q}</p>
                      <p className="mt-1 text-sm leading-relaxed">{f.a}</p>
                    </li>
                  ))}
                </ul>
                <TransitionLink href="/faq" className="mt-5 inline-block text-sm font-bold uppercase tracking-wider underline underline-offset-4">
                  All FAQs
                </TransitionLink>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
