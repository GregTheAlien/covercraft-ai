"use client";

import { useState } from "react";
import CoverLetterPreview from "./CoverLetterPreview";

type Step = "form" | "preview" | "checkout";

export default function GeneratorSection() {
  const [step, setStep] = useState<Step>("form");
  const [jobPost, setJobPost] = useState("");
  const [experience, setExperience] = useState("");
  const [tone, setTone] = useState<"professional" | "enthusiastic" | "concise">("professional");
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate() {
    setError("");
    if (!jobPost.trim() || !experience.trim()) {
      setError("Please fill in both the job post and your experience.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobPost, experience, tone }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setLetter(data.letter);
      setStep("preview");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function checkout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ letter }),
      });
      if (!res.ok) throw new Error("Checkout failed");
      const data = await res.json();
      window.location.href = data.url;
    } catch {
      setError("Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-violet-50 to-white py-12 px-4">
      <div className="mx-auto max-w-2xl">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8 text-sm font-medium">
          {(["form", "preview", "checkout"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              {i > 0 && <div className="w-8 h-px bg-gray-300" />}
              <div
                className={`flex items-center gap-1.5 ${
                  step === s ? "text-violet-600" : s === "form" || (s === "preview" && step === "checkout") ? "text-gray-400" : "text-gray-300"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                    step === s
                      ? "bg-violet-600 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="capitalize hidden sm:inline">{s === "form" ? "Your info" : s === "preview" ? "Preview" : "Download"}</span>
              </div>
            </div>
          ))}
        </div>

        {step === "form" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold mb-1">Tell us about the role</h2>
            <p className="text-gray-500 text-sm mb-6">We&apos;ll tailor every word to this specific job.</p>

            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Job Description *
            </label>
            <textarea
              value={jobPost}
              onChange={(e) => setJobPost(e.target.value)}
              rows={6}
              placeholder="Paste the full job description here..."
              className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
            />

            <label className="block mt-5 mb-2 text-sm font-semibold text-gray-700">
              Your Background *
            </label>
            <textarea
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              rows={5}
              placeholder="Paste your resume, or write a few sentences about your relevant experience, skills, and achievements..."
              className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
            />

            <label className="block mt-5 mb-2 text-sm font-semibold text-gray-700">Tone</label>
            <div className="flex gap-3 flex-wrap">
              {(["professional", "enthusiastic", "concise"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium border transition-colors capitalize ${
                    tone === t
                      ? "bg-violet-600 text-white border-violet-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-violet-400"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="mt-6 w-full rounded-full bg-violet-600 py-3.5 text-base font-bold text-white hover:bg-violet-700 disabled:opacity-60 transition-colors"
            >
              {loading ? "Generating your letter…" : "Generate my cover letter →"}
            </button>
            <p className="text-xs text-center text-gray-400 mt-3">Preview is free · $8 to unlock full download</p>
          </div>
        )}

        {step === "preview" && (
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Your cover letter is ready</h2>
                <button
                  onClick={() => setStep("form")}
                  className="text-sm text-gray-400 hover:text-gray-600"
                >
                  ← Edit
                </button>
              </div>
              <CoverLetterPreview letter={letter} />
            </div>

            {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1">
                <p className="font-bold text-lg">Unlock your full letter</p>
                <p className="text-sm text-gray-500 mt-0.5">Download as .txt — edit anywhere. 100% money-back guarantee.</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-extrabold gradient-text">$8</p>
              </div>
              <button
                onClick={checkout}
                disabled={loading}
                className="rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white hover:bg-violet-700 disabled:opacity-60 whitespace-nowrap transition-colors"
              >
                {loading ? "Loading…" : "Pay & Download →"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
