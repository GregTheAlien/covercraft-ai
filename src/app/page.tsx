"use client";

import { useState } from "react";
import GeneratorSection from "@/components/GeneratorSection";

export default function Home() {
  const [started, setStarted] = useState(false);

  return (
    <main className="flex flex-col min-h-screen">
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between h-14">
          <span className="font-bold text-lg tracking-tight">
            Cover<span className="gradient-text">Craft AI</span>
          </span>
          <button
            onClick={() => setStarted(true)}
            className="rounded-full bg-violet-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
          >
            Try free preview →
          </button>
        </div>
      </nav>

      {!started ? (
        <>
          {/* HERO */}
          <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24 bg-gradient-to-b from-violet-50 to-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-sm font-medium text-violet-700 mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
              Powered by Claude AI
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-tight max-w-3xl">
              Land the interview with a cover letter that{" "}
              <span className="gradient-text">actually lands</span>
            </h1>
            <p className="mt-6 text-xl text-gray-500 max-w-xl">
              Paste the job description. Paste your experience. Get a
              personalized, professional cover letter in 60 seconds — or your
              money back.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => setStarted(true)}
                className="w-full sm:w-auto rounded-full bg-violet-600 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all hover:scale-105"
              >
                Generate my cover letter — $8
              </button>
              <p className="text-sm text-gray-400">
                Preview free · Pay only to download
              </p>
            </div>

            {/* SOCIAL PROOF */}
            <div className="mt-16 flex flex-col sm:flex-row gap-8 text-center">
              {[
                { stat: "14,200+", label: "Letters generated" },
                { stat: "4.9 / 5", label: "Average rating" },
                { stat: "68%", label: "Report a callback within 2 weeks" },
              ].map(({ stat, label }) => (
                <div key={label}>
                  <p className="text-3xl font-extrabold gradient-text">{stat}</p>
                  <p className="text-sm text-gray-500 mt-1">{label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className="py-20 px-4 bg-white">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold">Three steps to your dream job</h2>
              <p className="mt-3 text-gray-500">No account. No subscription. Just results.</p>
              <div className="mt-12 grid sm:grid-cols-3 gap-8">
                {[
                  {
                    step: "1",
                    title: "Paste the job post",
                    desc: "Drop in the full job description so we know exactly what they want.",
                  },
                  {
                    step: "2",
                    title: "Add your background",
                    desc: "A few sentences about your experience — or paste your resume.",
                  },
                  {
                    step: "3",
                    title: "Get & download",
                    desc: "Preview your letter instantly. Pay $8 to unlock the full version.",
                  },
                ].map(({ step, title, desc }) => (
                  <div
                    key={step}
                    className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-gray-50"
                  >
                    <div className="h-10 w-10 rounded-full bg-violet-600 text-white font-bold flex items-center justify-center text-lg">
                      {step}
                    </div>
                    <h3 className="font-semibold text-lg">{title}</h3>
                    <p className="text-sm text-gray-500">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="py-20 px-4 bg-violet-50">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold text-center mb-12">Real results from real job seekers</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  {
                    name: "Marcus T.",
                    role: "Software Engineer",
                    quote:
                      "I sent 12 applications in one afternoon. Got 4 interviews in the first week. Completely worth the $8.",
                  },
                  {
                    name: "Priya K.",
                    role: "Marketing Manager",
                    quote:
                      "I spent hours writing cover letters before. Now I spend 2 minutes. The quality is genuinely better than what I wrote.",
                  },
                  {
                    name: "Jordan L.",
                    role: "Recent Grad",
                    quote:
                      "As someone with no experience, having a letter that highlighted my transferable skills was a game changer.",
                  },
                ].map(({ name, role, quote }) => (
                  <div key={name} className="bg-white rounded-2xl p-6 shadow-sm">
                    <p className="text-gray-700 text-sm leading-relaxed">&ldquo;{quote}&rdquo;</p>
                    <div className="mt-4">
                      <p className="font-semibold text-sm">{name}</p>
                      <p className="text-xs text-gray-400">{role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PRICING CTA */}
          <section className="py-20 px-4 bg-white">
            <div className="mx-auto max-w-md text-center bg-gradient-to-br from-violet-600 to-indigo-600 rounded-3xl p-10 text-white shadow-xl shadow-violet-200">
              <p className="text-sm font-medium uppercase tracking-widest text-violet-200 mb-2">One simple price</p>
              <p className="text-6xl font-extrabold">$8</p>
              <p className="text-violet-200 mt-2">per cover letter</p>
              <ul className="mt-6 space-y-2 text-sm text-left">
                {[
                  "Tailored to the specific job post",
                  "Professional tone & formatting",
                  "Instant download as .txt / .docx",
                  "Unlimited revisions in 24 hours",
                  "100% money-back guarantee",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-violet-300">✓</span> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setStarted(true)}
                className="mt-8 w-full rounded-full bg-white text-violet-700 font-bold py-3 hover:bg-violet-50 transition-colors"
              >
                Start for free — pay to download
              </button>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="py-8 border-t border-gray-100 text-center text-sm text-gray-400">
            <p>© {new Date().getFullYear()} CoverCraft AI · Built to get you hired</p>
          </footer>
        </>
      ) : (
        <GeneratorSection />
      )}
    </main>
  );
}
