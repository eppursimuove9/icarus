"use client";

import { useId, useState, type FormEvent } from "react";
import { btn } from "@/components/ui/button";

/** Demo contact form: validates client-side, sends nothing. */
export function ContactForm() {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(d.get("name") ?? "").trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.get("email") ?? ""))) next.email = "Enter a valid email address.";
    if (String(d.get("message") ?? "").trim().length < 10) next.message = "Your message should be at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`${uid}-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="rounded-[2rem] bg-theme-fg p-8 text-theme-bg">
        <p className="font-display text-big">Message received.</p>
        <p className="mt-3">Demo only: nothing was sent or stored. In production this would post to a form endpoint or CRM.</p>
      </div>
    );
  }

  const input = "mt-2 w-full rounded-2xl border-2 border-current bg-transparent px-4 py-3.5 text-lg";
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm font-bold">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: string) => ({
    id: `${uid}-${k}`,
    name: k,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor={`${uid}-name`} className="text-xs font-bold uppercase tracking-[0.2em]">Name</label>
        <input {...a11y("name")} autoComplete="name" className={input} />
        {err("name")}
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className="text-xs font-bold uppercase tracking-[0.2em]">Email</label>
        <input {...a11y("email")} type="email" autoComplete="email" className={input} />
        {err("email")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-topic`} className="text-xs font-bold uppercase tracking-[0.2em]">Topic</label>
        <select id={`${uid}-topic`} name="topic" className={`${input} appearance-none`} defaultValue="General">
          <option>General</option>
          <option>Wholesale &amp; stockists</option>
          <option>Press</option>
          <option>Collaborations</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-message`} className="text-xs font-bold uppercase tracking-[0.2em]">Message</label>
        <textarea {...a11y("message")} rows={6} className={input} />
        {err("message")}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className={btn.primary}>Send message</button>
      </div>
    </form>
  );
}
