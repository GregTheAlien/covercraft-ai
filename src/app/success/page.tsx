"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const params = useSearchParams();
  const [letter, setLetter] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const decodeLetter = useCallback(() => {
    const encoded = params.get("l");
    if (encoded) {
      try {
        setLetter(atob(encoded.replace(/-/g, "+").replace(/_/g, "/")));
      } catch {
        setLetter(null);
      }
    }
  }, [params]);

  useEffect(() => {
    decodeLetter();
  }, [decodeLetter]);

  function download() {
    if (!letter) return;
    const blob = new Blob([letter], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cover-letter.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  function copy() {
    if (!letter) return;
    navigator.clipboard.writeText(letter).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-violet-50 to-white flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full">
        {/* Success badge */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center text-3xl mb-4">
            ✅
          </div>
          <h1 className="text-3xl font-extrabold">Payment confirmed!</h1>
          <p className="text-gray-500 mt-2">Your cover letter is ready. Download or copy it below.</p>
        </div>

        {letter ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <pre className="whitespace-pre-wrap font-mono text-sm text-gray-700 leading-relaxed">
              {letter}
            </pre>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={download}
                className="flex-1 rounded-full bg-violet-600 py-3 text-sm font-bold text-white hover:bg-violet-700 transition-colors"
              >
                ↓ Download as .txt
              </button>
              <button
                onClick={copy}
                className="flex-1 rounded-full border border-gray-200 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {copied ? "Copied!" : "Copy to clipboard"}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center text-gray-500">
            <p>Loading your letter…</p>
          </div>
        )}

        <div className="mt-6 bg-violet-50 rounded-2xl p-5 text-sm text-gray-600">
          <p className="font-semibold mb-1">Pro tip</p>
          <p>Customize the opening line with the hiring manager&apos;s name if you know it. Personalization increases callback rates by up to 30%.</p>
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          Want another letter?{" "}
          <a href="/" className="text-violet-600 font-semibold hover:underline">
            Generate another →
          </a>
        </p>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
