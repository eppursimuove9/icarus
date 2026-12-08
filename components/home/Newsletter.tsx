"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Newsletter sign-up (demo: validates and confirms, stores nothing). */
export function Newsletter() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");
  const [email, setEmail] = useState("");
  const successRef = useRef<HTMLParagraphElement>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
    requestAnimationFrame(() => {
      if (successRef.current && !prefersReducedMotion()) {
        gsap.fromTo(successRef.current, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1 });
      }
    });
  };

  return (
    <section aria-labelledby={`${id}-title`} className="relative overflow-hidden bg-theme-fg px-4 py-24 text-theme-bg md:px-8 md:py-32">
      <div
        className="pointer-events-none absolute -right-[20vw] -top-[20vw] h-[60vw] w-[60vw] rounded-full opacity-90"
        style={{ background: "var(--theme-accent)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[1600px] gap-10 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em]">Newsletter</p>
          <h2 id={`${id}-title`} className="mt-4 font-display text-huge">
            Join the flight crew.
          </h2>
          <p className="mt-4 max-w-md text-lg">New flavors, limited drops and the occasional very good playlist. No spam, ever.</p>
        </div>
        <div className="md:pb-3">
          {status === "done" ? (
            <p ref={successRef} role="status" className="font-display text-big">
              You&apos;re on the list. Wheels up.
              <span className="mt-2 block font-sans text-sm normal-case tracking-normal opacity-80">
                Demo only: no email address was stored or sent.
              </span>
            </p>
          ) : (
            <form onSubmit={submit} noValidate className="relative">
              <label htmlFor={`${id}-email`} className="text-sm font-bold uppercase tracking-wider">
                Email address
              </label>
              <div className="mt-3 flex flex-col gap-3 rounded-[2rem] bg-theme-bg p-2 text-theme-fg focus-within:outline-3 focus-within:outline-offset-4 focus-within:outline-theme-bg sm:flex-row">
                <input
                  id={`${id}-email`}
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  aria-invalid={status === "error"}
                  aria-describedby={status === "error" ? `${id}-error` : undefined}
                  placeholder="you@altitude.com"
                  className="min-w-0 flex-1 bg-transparent px-5 py-3 text-lg outline-none placeholder:text-current/55 focus-visible:outline-none"
                />
                <button type="submit" className="rounded-full bg-theme-fg px-7 py-4 text-sm font-bold uppercase tracking-wider text-theme-bg transition-transform active:scale-95">
                  Sign me up
                </button>
              </div>
              {status === "error" && (
                <p id={`${id}-error`} role="alert" className="mt-3 text-sm font-bold">
                  Please enter a valid email address.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
