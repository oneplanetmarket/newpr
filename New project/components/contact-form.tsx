"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="rounded-[2rem] border border-white/55 bg-white/75 p-6 shadow-[0_20px_80px_rgba(22,36,30,0.08)] backdrop-blur sm:p-8">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label className="mb-2 block text-sm font-medium text-brand-ink" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-2xl border border-brand-ink/12 bg-white px-4 py-3 text-brand-ink outline-none transition placeholder:text-brand-ink/35 focus:border-brand-clay"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-brand-ink" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-2xl border border-brand-ink/12 bg-white px-4 py-3 text-brand-ink outline-none transition placeholder:text-brand-ink/35 focus:border-brand-clay"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-brand-ink" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            className="w-full rounded-2xl border border-brand-ink/12 bg-white px-4 py-3 text-brand-ink outline-none transition placeholder:text-brand-ink/35 focus:border-brand-clay"
            placeholder="Tell us about your organization, your products, or what you are looking for."
          />
        </div>

        <button type="submit" className="button-primary w-full justify-center sm:w-auto">
          Send message
        </button>
      </form>

      

      {submitted ? (
        <p className="mt-4 rounded-2xl bg-brand-moss/10 px-4 py-3 text-sm text-brand-moss">
          Thank you for submitting the form.
        </p>
      ) : null}
    </div>
  );
}
