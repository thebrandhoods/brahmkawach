import type { ReactNode } from "react";

type Tone = "light" | "dark";

export function SectionIntro({
  index,
  eyebrow,
  title,
  description,
  action,
  tone = "light",
  className = "",
}: {
  /** Optional zero-padded section number. Omit to render a clean eyebrow. */
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <div
      className={`grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] md:items-end md:gap-12 ${className}`}
    >
      <div>
        {index ? (
          <div className="flex items-center gap-3">
            <span
              className={`text-[0.66rem] font-semibold tabular-nums tracking-[0.16em] ${
                dark ? "text-gold-300/80" : "text-gold-600"
              }`}
            >
              {index}
            </span>
            <span
              aria-hidden
              className={`h-px w-8 ${
                dark ? "bg-gold-300/40" : "bg-gold-500/45"
              }`}
            />
          </div>
        ) : null}
        <div className="mt-3 flex items-center gap-3">
          <span
            aria-hidden
            className={`h-px w-8 ${
              dark ? "bg-gold-300/40" : "bg-gold-500/45"
            }`}
          />
          <p className={`eyebrow ${dark ? "text-cream-50/60" : "text-ink-500"}`}>
            {eyebrow}
          </p>
        </div>

        <h2
          className={`mt-4 max-w-2xl font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.01em] ${
            dark ? "text-cream-50" : "text-forest-950"
          }`}
        >
          {title}
        </h2>
      </div>

      {description || action ? (
        <div className="md:pb-2">
          {description ? (
            <p
              className={`max-w-md text-[0.95rem] leading-relaxed ${
                dark ? "text-cream-50/65" : "text-ink-700"
              }`}
            >
              {description}
            </p>
          ) : null}
          {action ? <div className="mt-5">{action}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
