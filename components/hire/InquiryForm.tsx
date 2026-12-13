"use client";

import { useSyncExternalStore } from "react";
import { profile, site } from "@/content/profile";
import { hire } from "@/content/hire";

const FIELD =
  "mt-2 block w-full rounded-2xl border border-line bg-ink px-4 py-3 text-cream placeholder:text-soft/70 focus:border-coral focus:outline-none";

/**
 * Project inquiry form. Posts to FormSubmit (free, no account), which emails
 * the owner; the first submission triggers a one-time activation email.
 * Works without JavaScript; the script only shows the thank-you state.
 */
export function InquiryForm() {
  // Read ?sent=1 after FormSubmit redirects back; false during prerender.
  const sent = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("sent") === "1",
    () => false,
  );

  if (sent) {
    return (
      <div role="status" className="rounded-[26px] border border-coral/60 bg-card p-8">
        <p className="font-display text-2xl font-semibold">Thanks, your brief is on its way.</p>
        <p className="mt-3 text-soft">I&apos;ll reply by email. For anything urgent, message me on WhatsApp.</p>
      </div>
    );
  }

  return (
    <form
      action={`https://formsubmit.co/${profile.email}`}
      method="POST"
      className="grid gap-5 rounded-[26px] border border-line bg-card p-6 sm:p-8"
    >
      <input type="hidden" name="_subject" value="New freelance project inquiry from your portfolio" />
      <input type="hidden" name="_next" value={`${site.url}/${hire.slug}/?sent=1`} />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Your name
          <input required name="name" autoComplete="name" className={FIELD} />
        </label>
        <label className="text-sm font-semibold">
          Work email
          <input required type="email" name="email" autoComplete="email" className={FIELD} />
        </label>
        <label className="text-sm font-semibold">
          Company <span className="font-normal text-soft">(optional)</span>
          <input name="company" autoComplete="organization" className={FIELD} />
        </label>
        <label className="text-sm font-semibold">
          What do you need?
          <select name="need" className={FIELD} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {hire.services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>Something else</option>
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          How would you like to work?
          <select name="engagement" className={FIELD} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {hire.engagements.map((e) => (
              <option key={e.title}>{e.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      <label className="text-sm font-semibold">
        Tell me about the project
        <textarea
          required
          name="message"
          rows={5}
          placeholder="What you're building, who it's for, what exists today, and your timeline."
          className={FIELD}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center rounded-full bg-coral px-7 font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          Send project brief
        </button>
        <span className="text-sm text-soft">Goes straight to my inbox. I&apos;m happy to sign an NDA first.</span>
      </div>
    </form>
  );
}
