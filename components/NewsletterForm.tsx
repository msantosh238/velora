"use client";

import { Check } from "lucide-react";
import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sent">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.includes("@")) return;

    setState("sent");

    setTimeout(() => {
      setState("idle");
      setEmail("");
    }, 2200);
  };

  return (
    <section className="w-full bg-[#1e2a22] py-12 sm:py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6">
        <div className="mx-auto w-full max-w-2xl text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/60 sm:text-[11px]">
            Stay connected
          </span>

          <h2 className="mt-1.5 text-[24px] font-bold leading-tight text-white sm:text-[28px] md:text-[32px]">
            Get first access
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-[13px] leading-relaxed text-white/70 sm:text-[14px]">
            Join our newsletter for early access to new drops, exclusive deals,
            and trail stories from the community.
          </p>

          <form
            onSubmit={submit}
            className="mx-auto mt-5 flex w-full max-w-lg flex-col gap-3 sm:mt-6 sm:flex-row">
            <div className="w-full flex-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>

              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-[14px] text-white placeholder:text-white/40 transition-all focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>

            <button
              type="submit"
              disabled={state === "sent"}
              className="h-12 w-full min-w-0 rounded-xl border-none bg-[#4c6b54] px-6 text-[14px] font-bold text-white transition-all duration-200 hover:bg-[#3a5240] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[140px]">
              {state === "sent" ? (
                <span className="flex items-center justify-center gap-2">
                  <Check size={16} />
                  Subscribed
                </span>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>

          <p className="mt-3 text-[11px] text-white/40 sm:text-[12px]">
            No spam, unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
