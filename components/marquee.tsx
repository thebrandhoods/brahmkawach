import { marqueeWords } from "@/lib/content";

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-b border-gold-500/15 bg-forest-900 py-5 text-cream-50">
      <p className="sr-only">{marqueeWords.join(" · ")}</p>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-linear-to-r from-forest-900 to-transparent sm:w-32"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-linear-to-l from-forest-900 to-transparent sm:w-32"
      />

      <div aria-hidden className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-10 pr-10"
          >
            {marqueeWords.map((word, index) => (
              <span key={`${copy}-${word}`} className="flex items-center gap-10">
                <span
                  className={`font-display text-[clamp(1.05rem,1.7vw,1.45rem)] leading-none tracking-[-0.01em] ${
                    index % 2 === 0
                      ? "text-gold-200"
                      : "italic text-cream-50/65"
                  }`}
                >
                  {word}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 border border-gold-300/45" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
