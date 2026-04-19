"use client";

import { useState, FormEvent } from "react";

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: wire up to email provider (Mailchimp, ConvertKit, etc.)
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#0d0d0d", color: "#f0ede8" }}>
      {/* Nav / Logo */}
      <header className="w-full px-6 py-6 flex justify-center border-b" style={{ borderColor: "#1f1f1f" }}>
        <span className="text-sm tracking-widest uppercase" style={{ color: "#c8a96e", letterSpacing: "0.2em" }}>
          Client Behaviour Lab
        </span>
      </header>

      {/* ── HERO ── */}
      <section className="w-full max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "#c8a96e", letterSpacing: "0.25em" }}>
          Introducing B-SCOM — Founding Cohort
        </p>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-8" style={{ lineHeight: "1.15" }}>
          Put an end to clients dropping off before they get better and the gaps in your schedule that follow
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto" style={{ color: "#b0a99a", lineHeight: "1.7" }}>
          Most clinicians are technically excellent. But patient dropout is rarely a clinical problem — it&apos;s a behavioural science gap. B-SCOM teaches you how to close it, so patients actually finish their care and get the outcomes they came for.
        </p>
        <a
          href="#reserve"
          className="inline-block px-10 py-4 rounded-sm text-sm font-semibold tracking-wide transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#c8a96e", color: "#0d0d0d", letterSpacing: "0.08em" }}
        >
          Reserve My Spot
        </a>
      </section>

      {/* ── VIDEO ── */}
      <section className="w-full max-w-4xl mx-auto px-6 py-12">
        <div
          className="relative w-full rounded-sm overflow-hidden"
          style={{
            border: "1px solid #2a2a2a",
            backgroundColor: "#141414",
            aspectRatio: "16 / 9",
          }}
        >
          {/* VSL placeholder — swap in the embed when ready */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#c8a96e" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#0d0d0d">
                <polygon points="8,5 19,12 8,19" />
              </svg>
            </div>
            <p className="text-sm" style={{ color: "#6b6b6b" }}>
              Video loading…
            </p>
          </div>
        </div>
      </section>

      {/* ── THIS IS FOR YOU IF ── */}
      <section className="w-full max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-xl font-semibold mb-8" style={{ color: "#c8a96e" }}>
          This is for you if…
        </h2>
        <ul className="space-y-5">
          {[
            "You're a skilled RMT or allied health clinician whose patients often improve — but only if they actually finish the treatment plan.",
            "You've noticed a gap between what patients say they want in the room and what they follow through on between sessions.",
            "You're tired of rebooking from a place of hoping and want a framework that makes consistent follow-through the default.",
            "You believe patient outcomes are the measure of clinical success and you're ready to close the behavioural science gap between your skills and their results.",
          ].map((item, i) => (
            <li key={i} className="flex gap-4 items-start">
              <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: "#1f1f1f", color: "#c8a96e" }}>
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="#c8a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span style={{ color: "#d4cfc9", lineHeight: "1.65" }}>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── THIS IS NOT FOR YOU IF ── */}
      <section className="w-full max-w-2xl mx-auto px-6 py-4 pb-16">
        <div className="rounded-sm p-8" style={{ backgroundColor: "#141414", border: "1px solid #1f1f1f" }}>
          <h2 className="text-xl font-semibold mb-8" style={{ color: "#6b6b6b" }}>
            This is not for you if…
          </h2>
          <ul className="space-y-5">
            {[
              "You're looking for marketing tactics or sales scripts to fill a schedule regardless of patient fit.",
              "You want a quick fix — B-SCOM is a framework you apply deliberately across every touchpoint, which takes practice.",
              "You're not yet seeing patients regularly and don't have a patient journey to work with.",
            ].map((item, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="flex-shrink-0 mt-1" style={{ color: "#6b6b6b" }}>✕</span>
                <span style={{ color: "#6b6b6b", lineHeight: "1.65" }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── AUTHORITY ── */}
      <section className="w-full max-w-2xl mx-auto px-6 py-16">
        <div className="flex flex-col gap-6">
          <div className="w-10 h-px" style={{ backgroundColor: "#c8a96e" }} />
          <p className="text-base md:text-lg" style={{ color: "#b0a99a", lineHeight: "1.8" }}>
            B-SCOM was developed by a practicing Registered Massage Therapist and clinic owner who spent years refining why some patients follow through and others don&apos;t — and discovered the answer had almost nothing to do with clinical technique. Drawing on behavioural science, cognitive bias research, and real patient journey mapping, the framework now gives clinicians the tools to design follow-through into care from the very first contact.
          </p>
          <p className="text-sm" style={{ color: "#c8a96e" }}>
            — Founder, Client Behaviour Lab
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full max-w-2xl mx-auto px-6">
        <div className="w-full h-px" style={{ backgroundColor: "#1f1f1f" }} />
      </div>

      {/* ── EMAIL CAPTURE ── */}
      <section id="reserve" className="w-full max-w-2xl mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Secure your founding cohort spot
          </h2>
          <p className="text-sm" style={{ color: "#6b6b6b" }}>
            Founding cohort pricing: <span style={{ color: "#c8a96e" }}>$197</span>
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-12">
            <p className="text-lg font-semibold mb-2" style={{ color: "#c8a96e" }}>You&apos;re on the list.</p>
            <p style={{ color: "#b0a99a" }}>Check your inbox — details are on the way.</p>
          </div>
        ) : (
          <>
            <p className="text-center text-sm mb-8" style={{ color: "#6b6b6b" }}>
              No pressure. No spam. Just the details.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 rounded-sm text-sm outline-none transition-colors"
                style={{
                  backgroundColor: "#141414",
                  border: "1px solid #2a2a2a",
                  color: "#f0ede8",
                  caretColor: "#c8a96e",
                }}
              />
              <input
                type="email"
                placeholder="Your email address"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-5 py-4 rounded-sm text-sm outline-none transition-colors"
                style={{
                  backgroundColor: "#141414",
                  border: "1px solid #2a2a2a",
                  color: "#f0ede8",
                  caretColor: "#c8a96e",
                }}
              />
              <button
                type="submit"
                className="w-full py-4 rounded-sm text-sm font-semibold tracking-wide transition-opacity hover:opacity-90 mt-2"
                style={{ backgroundColor: "#c8a96e", color: "#0d0d0d", letterSpacing: "0.08em" }}
              >
                Reserve My Spot
              </button>
            </form>
          </>
        )}
      </section>

      {/* Footer */}
      <footer className="w-full px-6 py-8 text-center border-t" style={{ borderColor: "#1f1f1f" }}>
        <p className="text-xs" style={{ color: "#4a4a4a" }}>
          © {new Date().getFullYear()} Client Behaviour Lab. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
