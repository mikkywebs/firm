"use client";

import { useState, type FormEvent } from "react";
import Reveal from "@/components/Reveal";
import { org, corporateInfo } from "@/lib/content";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          subject: form.get("subject"),
          message: form.get("message"),
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">Contact Us</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
      </section>

      <section className="mx-auto grid max-w-4xl gap-12 px-4 py-16 sm:grid-cols-2 sm:px-6">
        <Reveal direction="left">
          <h2 className="font-display text-xl text-ink">Institutional Enquiries</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            {org.fullName} welcomes enquiries from researchers, partners,
            press and the public.
          </p>
          <dl className="mt-6 space-y-2 text-sm text-ink/70">
            <div>
              <dt className="text-burgundy">Registered address</dt>
              <dd>{corporateInfo.registeredAddress}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal direction="right">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-ink/70" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-ink/70" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-ink/70" htmlFor="subject">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-ink/70" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-sm bg-burgundy px-6 py-3 text-sm font-medium tracking-wide text-ivory transition hover:bg-burgundy-deep disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="text-sm text-burgundy">
              Thank you — your message has been received.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-700">
              Something went wrong. Please try again shortly.
            </p>
          )}
        </form>
        </Reveal>
      </section>
    </>
  );
}
