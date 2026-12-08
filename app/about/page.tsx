import type { Metadata } from "next";
import Image from "next/image";
import { PageTheme } from "@/components/providers/PageTheme";
import { MythStory } from "@/components/about/MythStory";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { btn } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { nightTheme } from "@/data/flavors";

export const metadata: Metadata = {
  title: "Our story: the myth of Icarus",
  description:
    "Why an energy drink is named after Icarus, the boy who flew too close to the sun. Our take on the myth: go higher, and know your limits. 80 mg caffeine per 250 ml, always on the label.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "Our story — Icarus Energy" },
};

const values = [
  { title: "Go higher", text: "Bold flavors, loud cans, big ideas. We make things for people who aim up." },
  { title: "Say it on the label", text: "Caffeine, sugar, vitamins: exact amounts, large type, no proprietary blends." },
  { title: "Know your limits", text: "80 mg per 250 ml. Not for kids, pregnancy or caffeine-sensitive people. We say it every time." },
  { title: "Make it beautiful", text: "A can is the smallest billboard in the world. Ours should make your fridge look better." },
];

export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Our story", path: "/about" },
  ];
  return (
    <>
      <PageTheme theme={nightTheme} />
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "Our story — Icarus Energy",
            url: `${site.url}/about`,
            about: { "@id": `${site.url}/#organization` },
          },
        ]}
      />

      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-4 pb-12 pt-[calc(var(--header-h)+2rem)] text-cream md:px-8">
        <Image
          src="/images/lifestyle/sunset.jpg"
          alt="An orange sun setting over a misty lake"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="[&_a]:text-cream [&_span]:text-cream">
            <Breadcrumbs items={crumbs} />
          </div>
          <SplitReveal as="h1" type="chars" immediate className="mt-6 font-display text-giant">
            Flew too close to the sun.
          </SplitReveal>
          <p className="mt-6 max-w-2xl text-xl leading-snug md:text-2xl">
            We named an energy drink after the most famous over-achiever in mythology. Here&apos;s why, and what we
            learned from him.
          </p>
        </div>
      </section>

      <MythStory />

      <section aria-labelledby="values-title" className="bg-theme-fg px-4 py-24 text-theme-bg md:px-8 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <SplitReveal as="h2" id="values-title" className="font-display text-huge">
            What we believe.
          </SplitReveal>
          <Reveal as="ul" stagger={0.1} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="flex min-h-64 flex-col justify-between rounded-[2rem] border-2 border-current p-7">
                <span className="font-display text-6xl leading-none text-[#B93A00]" aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-4xl leading-none">{v.title}</h3>
                  <p className="mt-3 leading-relaxed">{v.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="grid gap-0 md:grid-cols-2">
        <div className="relative aspect-square md:aspect-auto">
          <Image src="/images/lifestyle/night-sky.jpg" alt="Milky Way over dark mountains at the edge of dawn" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-6 px-4 py-20 md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em]">Est. {site.founded} · {site.location}</p>
          <SplitReveal as="h2" className="font-display text-huge">
            Your turn to take off.
          </SplitReveal>
          <p className="max-w-md text-lg">Four flavors, two can sizes and a powder for the road. Pick your altitude.</p>
          <div>
            <TransitionLink href="/shop" className={btn.primary}>
              Find your flavor
            </TransitionLink>
          </div>
          <p className="max-w-md text-xs opacity-80">{site.fictionNotice}</p>
        </div>
      </section>
    </>
  );
}
