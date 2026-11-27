import { ArrowRight } from "@/components/icons";
import { HeroVisual } from "@/components/scenes/hero-visual";
import { heroPromises } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-gold-500/15 bg-forest-950 text-cream-50"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(224,199,149,0.1),transparent_34%),radial-gradient(circle_at_82%_86%,rgba(63,143,108,0.14),transparent_40%)]" />
        <div className="stage-grid absolute inset-0 opacity-20" />
        <div className="noise absolute inset-0 opacity-[0.045] mix-blend-overlay" />
      </div>

      <div className="container-page relative grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.02fr_0.98fr]">
        <div className="flex flex-col justify-center py-16 sm:py-20 lg:py-24 lg:pr-16">
          <div className="animate-rise flex items-center gap-3">
            <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold-300" />
            <p className="eyebrow text-gold-300/90">
              Satva Vastu Studio — Delhi | Uttarakhand | Chandigarh | Noida |
              Ludhiana
            </p>
          </div>

          <div
            className="animate-rise mt-8 flex items-center gap-3 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-cream-50/45"
            style={{ animationDelay: "50ms" }}
          >
            <span aria-hidden className="h-px w-10 bg-gold-300/30" />
            <span>Bracelets · Astrology · Vastu</span>
          </div>

          <h1
            className="animate-rise mt-4 font-display text-[clamp(3.7rem,7.4vw,6.4rem)] leading-[0.84] tracking-[-0.035em] text-cream-50 text-shadow-hero"
            style={{ animationDelay: "80ms" }}
          >
            Brahm<span className="italic text-gold-200">Kawach</span>
          </h1>

          <p
            className="animate-rise mt-7 max-w-[30rem] font-display text-[clamp(1.55rem,2.6vw,2.15rem)] italic leading-[1.12] text-gold-200"
            style={{ animationDelay: "150ms" }}
          >
            Wear the power of natural crystals.
          </p>

          <p
            className="animate-rise mt-4 max-w-[28rem] text-[0.95rem] leading-relaxed text-cream-50/70"
            style={{ animationDelay: "220ms" }}
          >
            Hand-selected crystal bracelets, and private Vedic consultations
            with Chandan Girdhar.
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"
            style={{ animationDelay: "290ms" }}
          >
            <a href="#shop" className="btn btn-gold">
              Explore the collection
            </a>
            <a href="/consultations" className="link-quiet">
              Book a consultation
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <ul
            className="animate-rise mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-cream-50/15 pt-6 sm:grid-cols-4 sm:gap-x-0"
            style={{ animationDelay: "360ms" }}
          >
            {heroPromises.map((promise) => (
              <li
                key={promise.title}
                className="sm:border-l sm:border-cream-50/12 sm:pl-4 sm:first:border-l-0 sm:first:pl-0"
              >
                <span
                  aria-hidden
                  className="block h-1.5 w-1.5 rotate-45 border border-gold-300/60"
                />
                <p className="mt-3 text-[0.76rem] font-semibold leading-snug text-cream-50">
                  {promise.title}
                </p>
                <p className="mt-1 text-[0.68rem] leading-snug text-cream-50/55">
                  {promise.note}
                </p>
              </li>
            ))}
          </ul>

          <a
            href="#about"
            className="animate-rise mt-10 inline-flex w-fit items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-cream-50/45 transition-colors hover:text-cream-50"
            style={{ animationDelay: "430ms" }}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-cream-50/15">
              <ArrowRight className="h-3.5 w-3.5 rotate-90" />
            </span>
            Scroll to explore
          </a>
        </div>

        <div className="relative -mx-5 min-h-[31rem] sm:-mx-8 sm:min-h-[36rem] lg:mx-0 lg:-mr-10 lg:min-h-0">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
