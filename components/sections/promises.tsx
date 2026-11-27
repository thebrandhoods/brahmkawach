import { GemIcon, LotusMark, ShieldCheck, Users } from "@/components/icons";
import { promises } from "@/lib/content";

const icons = {
  lotus: LotusMark,
  shield: ShieldCheck,
  gem: GemIcon,
  users: Users,
} as const;

export function Promises() {
  return (
    <section
      aria-labelledby="promises-heading"
      className="relative overflow-hidden border-t border-cream-300 bg-cream-100 py-16 sm:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_30%,rgba(201,169,112,0.12),transparent_34%)]"
      />

      <div className="container-page relative grid gap-10 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold-500/45" />
            <p className="eyebrow text-ink-500">The promise</p>
          </div>

          <h2
            id="promises-heading"
            className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em] text-forest-950"
          >
            Small things, held to a standard.
          </h2>
          <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-ink-500">
            The work is quiet: natural stones, private sessions, and advice that
            respects your intelligence.
          </p>
          <div aria-hidden className="mt-6 h-px w-16 bg-gold-500/40" />
        </div>

        <ul className="grid gap-px border border-cream-300 bg-cream-300 sm:grid-cols-2">
          {promises.map((promise) => {
            const Icon = icons[promise.icon];

            return (
              <li
                key={promise.title}
                className="group relative bg-cream-50 p-6 transition-colors hover:bg-cream-100 sm:p-7"
              >
                <Icon className="h-7 w-7 text-gold-600" />

                <h3 className="mt-5 font-display text-xl leading-tight text-forest-950">
                  {promise.title}
                </h3>
                <p className="mt-2 max-w-xs text-[0.82rem] leading-relaxed text-ink-500">
                  {promise.description}
                </p>
                <span
                  aria-hidden
                  className="mt-5 block h-px w-8 bg-gold-500/40 transition-all duration-500 group-hover:w-14 group-hover:bg-gold-500/70"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
