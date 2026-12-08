import { reviews } from "@/data/content";
import { getFlavor } from "@/data/flavors";
import { Marquee } from "@/components/ui/Marquee";
import { SplitReveal } from "@/components/ui/SplitReveal";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${i < n ? "" : "opacity-25"}`} aria-hidden="true">
          <path fill="currentColor" d="M10 1.5l2.6 5.6 6 .6-4.5 4.1 1.3 6L10 14.8 4.6 17.8l1.3-6L1.4 7.7l6-.6z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ r }: { r: (typeof reviews)[number] }) {
  const flavor = getFlavor(r.flavor);
  return (
    <figure
      className="mx-2 flex w-[19rem] shrink-0 flex-col justify-between gap-6 rounded-[2rem] p-6 md:w-[24rem]"
      style={{ background: flavor.theme.bg, color: flavor.theme.fg }}
    >
      <Stars n={r.rating} />
      <blockquote className="text-lg font-medium leading-snug">“{r.text}”</blockquote>
      <figcaption className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
        <span>
          {r.name} · {r.city}
        </span>
        <span className="rounded-full border-2 border-current px-2 py-0.5">{flavor.short}</span>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const half = Math.ceil(reviews.length / 2);
  return (
    <section aria-labelledby="reviews-title" className="overflow-hidden bg-theme-bg py-24 text-theme-fg md:py-36">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em]">Flight log</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <SplitReveal as="h2" id="reviews-title" className="font-display text-huge">
            Pilots report in.
          </SplitReveal>
          <p className="max-w-xs text-sm opacity-80">Sample reviews for a fictional brand, written to show the layout.</p>
        </div>
      </div>
      <div className="mt-14 space-y-4">
        <Marquee speed={60} pauseOnHover label="Customer reviews, row 1">
          {reviews.slice(0, half).map((r) => (
            <ReviewCard key={r.name} r={r} />
          ))}
        </Marquee>
        <Marquee speed={70} reverse pauseOnHover label="Customer reviews, row 2">
          {reviews.slice(half).map((r) => (
            <ReviewCard key={r.name} r={r} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
