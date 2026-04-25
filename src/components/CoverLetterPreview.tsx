"use client";

type Props = { letter: string };

export default function CoverLetterPreview({ letter }: Props) {
  const lines = letter.split("\n");
  // Show first ~8 lines clearly, blur the rest to encourage purchase
  const visibleCount = 8;
  const visibleLines = lines.slice(0, visibleCount);
  const blurredLines = lines.slice(visibleCount);

  return (
    <div className="relative font-mono text-sm leading-relaxed text-gray-700 bg-gray-50 rounded-xl p-5 overflow-hidden">
      <div>
        {visibleLines.map((line, i) => (
          <p key={i} className="min-h-[1.4em]">
            {line || "\u00A0"}
          </p>
        ))}
      </div>
      {blurredLines.length > 0 && (
        <div className="relative">
          <div className="blur-sm select-none pointer-events-none">
            {blurredLines.map((line, i) => (
              <p key={i} className="min-h-[1.4em]">
                {line || "\u00A0"}
              </p>
            ))}
          </div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50/10 to-gray-50 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-4">
            <div className="bg-white border border-gray-200 rounded-full px-4 py-2 text-xs font-semibold text-gray-600 shadow-sm">
              🔒 Full letter unlocked after payment
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
