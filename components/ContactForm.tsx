"use client";

import { useState } from "react";
import { BearBadge } from "@/components/Marks";
import { bb, services } from "@/lib/bear-builders";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const ERR = "#9a2d17"; // brick — readable on the bone card

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!email) next.email = "We need an email to reply to.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "That email address looks off.";
    if (!message) next.message = "Let us know what you're after.";

    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    // Demo: nothing is sent. A live build posts here and emails the shop.
    setFirstName(name.split(" ")[0]);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="slab">
        <span className="slab-clip" aria-hidden />
        <div className="slab-sheet flex flex-col items-center px-7 py-12 text-center">
          <BearBadge size={74} title="Bear Builders" />
          <h2 className="display mt-5 text-[1.9rem] leading-none">Thanks, {firstName}.</h2>
          <p className="mt-3 max-w-[24rem] text-stone">
            We&apos;ve got your request and will be in touch soon. Need us sooner? Call{" "}
            <a href={bb.phoneHref} className="font-semibold text-gold-deep underline-offset-2 hover:underline">
              {bb.phone}
            </a>
            .
          </p>
          <button type="button" onClick={() => setSent(false)} className="btn btn-line mt-7">
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="slab">
      <span className="slab-clip" aria-hidden />
      <div className="slab-sheet grid gap-5 p-5 min-[560px]:p-6">
        <div>
          <label htmlFor="cf-name" className="label !mb-1.5 block">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            className="field"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "cf-name-err" : undefined}
          />
          {errors.name && (
            <p id="cf-name-err" className="mt-1.5 text-[13px]" style={{ color: ERR }}>
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-5 min-[560px]:grid-cols-2">
          <div>
            <label htmlFor="cf-email" className="label !mb-1.5 block">
              Email
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              className="field"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "cf-email-err" : undefined}
            />
            {errors.email && (
              <p id="cf-email-err" className="mt-1.5 text-[13px]" style={{ color: ERR }}>
                {errors.email}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="cf-phone" className="label !mb-1.5 block">
              Phone <span className="font-normal normal-case tracking-normal text-stone">(optional)</span>
            </label>
            <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className="field" />
          </div>
        </div>

        <div>
          <label htmlFor="cf-finish" className="label !mb-1.5 block">
            Finish
          </label>
          <select id="cf-finish" name="finish" className="field" defaultValue="Not sure yet">
            {services.map((s) => (
              <option key={s.key}>{s.name}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </div>

        <div>
          <label htmlFor="cf-message" className="label !mb-1.5 block">
            Your project
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            placeholder="What are you finishing, and when do you need it?"
            className="field resize-y py-3"
            style={{ minHeight: 120 }}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "cf-message-err" : undefined}
          />
          {errors.message && (
            <p id="cf-message-err" className="mt-1.5 text-[13px]" style={{ color: ERR }}>
              {errors.message}
            </p>
          )}
        </div>

        <button type="submit" className="btn w-full min-[560px]:w-auto min-[560px]:justify-self-start">
          Request a quote
        </button>
      </div>
    </form>
  );
}
