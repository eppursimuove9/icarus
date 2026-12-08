"use client";

import { useId, useState } from "react";

/** Accessible disclosure list. Answers stay in the DOM (crawlable), only visually collapsed. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t-2 border-current">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q} className="border-b-2 border-current">
            <h3>
              <button
                type="button"
                id={`${uid}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-xl font-bold leading-snug md:text-2xl">{item.q}</span>
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-current text-xl transition-transform duration-500 ease-out-expo ${isOpen ? "rotate-45 bg-theme-fg text-theme-bg" : "group-hover:rotate-90"}`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`${uid}-a-${i}`}
              role="region"
              aria-labelledby={`${uid}-q-${i}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-3xl pb-6 text-lg leading-relaxed">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
