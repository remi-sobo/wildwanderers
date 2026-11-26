"use client";

import { useState } from "react";
import { listCopy } from "@/content/home";
import { clsx } from "@/lib/clsx";

const fieldBase =
  "w-full rounded-xl border border-bark/20 bg-bone px-4 py-3 font-sans text-[15px] text-ink outline-none transition-colors placeholder:text-ink/35 focus-visible:border-amber focus-visible:ring-2 focus-visible:ring-amber/40";

type Props = {
  /** Unique per page: the homepage carries this form in the hero and the footer. */
  id: string;
  /** "dark" when the form sits on forest, so the fine print reads in bone. */
  tone?: "light" | "dark";
  submit?: string;
  success?: { eyebrow: string; body: string };
  className?: string;
};

// The one mailing-list signup: homepage hero, footer, and the Trailhead. Posts
// JSON to the route handler, which rate-limits, checks the honeypot, and
// writes one row through the anon insert-only policy on library_subscribers.
// A warm success state replaces the field. The fine print under every copy of
// this form says the same true thing about what joining means.
export default function JoinListForm({
  id,
  tone = "light",
  submit = listCopy.submit,
  success = listCopy.success,
  className,
}: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const email = String(form.get("email") ?? "");
    const company = String(form.get("company") ?? "");

    setStatus("sending");
    setMessage(null);
    try {
      const res = await fetch("/api/trailhead/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setStatus("done");
        formEl.reset();
      } else {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Try again in a moment.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Try again in a moment.");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className={clsx("max-w-[520px] rounded-[18px] border border-bark/15 bg-bone p-6", className)}>
        <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-deep">
          {success.eyebrow}
        </div>
        <p className="mt-2 font-sans text-[15px] leading-[1.6] text-[#4A4234]">{success.body}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={clsx("relative max-w-[520px]", className)}>
      {/* Honeypot, off-screen for people, catnip for bots. */}
      <div aria-hidden className="absolute left-[-9999px]" tabIndex={-1}>
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          className={fieldBase}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="group/btn relative shrink-0 overflow-hidden rounded-full bg-amber px-6 py-3 font-sans text-[14px] font-semibold text-ink transition-colors hover:bg-amber-deep disabled:opacity-70"
        >
          {status === "sending" ? listCopy.sending : submit}
        </button>
      </div>
      {status === "error" && message && (
        <p role="alert" className="mt-3 font-sans text-[13.5px] text-[#b4472e]">
          {message}
        </p>
      )}
      <p
        className={clsx(
          "mt-3 font-sans text-[12.5px] leading-[1.55]",
          tone === "dark" ? "text-bone/65" : "text-[#5A5142]",
        )}
      >
        {listCopy.note}
      </p>
    </form>
  );
}
