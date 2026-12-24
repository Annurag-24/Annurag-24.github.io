"use client";

import { useState, type FormEvent } from "react";
import { Select } from "@/components/hire/Select";
import { hire } from "@/content/hire";
import { profile } from "@/content/profile";
import { whatsappUrl } from "@/lib/contact";

const FIELD =
  "mt-2 block w-full rounded-2xl border border-line bg-ink px-4 py-3 text-cream placeholder:text-soft hover:border-cream/40 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/30";
const TIMEOUT_MS = 15000;

type Status = "idle" | "sending" | "sent" | "failed";

/**
 * Project inquiry form. Sends in the background to FormSubmit's AJAX
 * endpoint (free, no account; the first submission triggers a one-time
 * activation email to the owner). If it fails or takes longer than 15 s,
 * the visitor gets one-tap WhatsApp and email buttons with their brief
 * already filled in, so a lead is never lost. Without JavaScript the form
 * still posts to FormSubmit directly.
 */
export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [need, setNeed] = useState("");
  const [engagement, setEngagement] = useState("");
  const [brief, setBrief] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data._honey) return;
    const summary = [
      "Hi Anurag, here's my project brief.",
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.company ? `Company: ${data.company}` : "",
      data.need ? `Need: ${data.need}` : "",
      data.engagement ? `Way of working: ${data.engagement}` : "",
      "",
      data.message,
    ]
      .filter((l, i, all) => l !== "" || all[i - 1] !== "")
      .join("\n");
    setBrief(summary);
    setStatus("sending");

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "New project inquiry from your portfolio",
          _template: "table",
          name: data.name,
          email: data.email,
          company: data.company,
          need: data.need,
          engagement: data.engagement,
          message: data.message,
        }),
        signal: controller.signal,
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      setStatus(res.ok && String(json.success) === "true" ? "sent" : "failed");
    } catch {
      setStatus("failed");
    } finally {
      window.clearTimeout(timer);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[26px] border border-coral/60 bg-card p-8">
        <p className="font-display text-2xl font-semibold">Thanks, your brief is on its way.</p>
        <p className="mt-3 text-soft">I&apos;ll reply by email. For anything urgent, message me on WhatsApp.</p>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div role="alert" className="rounded-[26px] border border-coral/60 bg-card p-8">
        <p className="font-display text-2xl font-semibold">The form couldn&apos;t send just now.</p>
        <p className="mt-3 text-soft">Your brief is ready below. Send it in one tap on WhatsApp or by email instead.</p>
        <pre className="mt-5 max-h-48 overflow-auto whitespace-pre-wrap rounded-2xl border border-line bg-ink p-4 font-sans text-sm text-soft">{brief}</pre>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl(brief)}
            className="inline-flex min-h-12 items-center rounded-full bg-coral px-6 font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Send on WhatsApp
          </a>
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Project inquiry")}&body=${encodeURIComponent(brief)}`}
            className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-semibold text-cream transition-colors hover:border-coral"
          >
            Send by email
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="min-h-12 px-2 font-semibold text-soft hover:text-cream">
            Edit brief
          </button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";
  return (
    <form
      action={`https://formsubmit.co/${profile.email}`}
      method="POST"
      onSubmit={onSubmit}
      aria-busy={sending}
      className="grid gap-5 rounded-[26px] border border-line bg-card p-6 sm:p-8"
    >
      <input type="hidden" name="_subject" value="New project inquiry from your portfolio" />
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
        <Select
          name="need"
          label="What do you need?"
          options={[...hire.services.map((s) => s.title), "Something else"]}
          value={need}
          onChange={setNeed}
        />
        <div className="sm:col-span-2">
          <Select
            name="engagement"
            label="How would you like to work?"
            options={[...hire.engagements.map((x) => x.title), "Not sure yet"]}
            value={engagement}
            onChange={setEngagement}
          />
        </div>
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
          disabled={sending}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-coral px-7 font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-80"
        >
          {sending ? (
            <>
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
              Sending…
            </>
          ) : (
            "Send project brief"
          )}
        </button>
        <span className="text-sm text-soft">Goes straight to my inbox through FormSubmit and is used only to reply. I&apos;m happy to sign an NDA first.</span>
      </div>
    </form>
  );
}
