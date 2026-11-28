import { ArrowRight } from "@/components/icons";
import { Media } from "@/components/media";
import { RecognitionGrid } from "@/components/recognition-grid";
import { PortraitScene } from "@/components/scenes/portrait-scene";
import { ZodiacWheel } from "@/components/zodiac-wheel";
import { images } from "@/lib/content";

const roles = [
  "Astrology",
  "Numerology",
  "Vastu",
  "Tarot",
  "Aura & energy healing",
];

export function Meet() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cream-100 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_18%,rgba(201,169,112,0.14),transparent_34%),radial-gradient(circle_at_12%_88%,rgba(63,143,108,0.08),transparent_38%)]"
      />
      <ZodiacWheel className="pointer-events-none absolute -right-48 top-1/2 hidden h-[32rem] w-[32rem] -translate-y-1/2 text-gold-600/12 lg:block xl:-right-24" />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden
              className="absolute -left-3 -top-3 hidden h-full w-full border border-gold-500/35 sm:block"
            />
            <span aria-hidden className="absolute -left-3 -top-3 z-10 h-6 w-6 border-l border-t border-gold-600/70" />
            <span aria-hidden className="absolute -right-3 -bottom-3 z-10 h-6 w-6 border-b border-r border-gold-600/70" />

            <Media
              src={images.portrait}
              alt="Chandan Girdhar, astrologer, numerologist and Vastu consultant"
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 100vw"
              tone="portrait"
              fallback={<PortraitScene />}
              className="aspect-[4/5]"
            />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest-950/25 via-transparent to-transparent"
            />

            <figcaption className="absolute bottom-4 left-4 right-4 border border-cream-300 bg-cream-50/95 px-4 py-3 backdrop-blur-sm sm:-bottom-6 sm:left-auto sm:-right-6 sm:w-auto sm:min-w-[15rem]">
              <span aria-hidden className="mb-2 block h-px w-8 bg-gold-500/60" />
              <span className="block font-display text-xl leading-tight text-forest-950">
                Chandan Girdhar
              </span>
              <span className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
                Founder, Satva Vastu Studio
              </span>
            </figcaption>
          </figure>

          <div className="relative">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-gold-500/45" />
              <p className="eyebrow text-ink-500">About</p>
            </div>

            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.3rem,4.4vw,3.6rem)] leading-[1.02] tracking-[-0.01em] text-forest-950">
              India’s top vastu consultant and numerologist
            </h2>

            <p className="mt-6 max-w-xl text-[0.97rem] leading-relaxed text-ink-700">
              Chandan Girdhar is an astrologer, numerologist and Vastu
              consultant based in Delhi, with offices in Uttarakhand, Chandigarh,
              Noida and Ludhiana. His work brings the chart, the
              home and the everyday decision into one conversation.
            </p>
            <p className="mt-4 max-w-xl text-[0.97rem] leading-relaxed text-ink-700">
              Sessions are private and one-to-one. You leave with a clearer read
              of the situation, and something specific to do.
            </p>
            <p className="mt-4 max-w-xl text-[0.97rem] leading-relaxed text-ink-700">
              His work has been recognised at the Iconic Peace Award Council and
              on the Astro Mahesh Conclave stage, with studio visits from
              celebrity guests.
            </p>

            <blockquote className="mt-8 max-w-xl border-l border-gold-500/60 pl-5">
              <p className="font-display text-[1.35rem] italic leading-snug text-forest-950">
                “Your chart is not a verdict. It is a map — and you decide how
                to travel.”
              </p>
              <footer className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
                Chandan Girdhar
              </footer>
            </blockquote>

            <ul className="mt-8 flex flex-wrap gap-2">
              {roles.map((role) => (
                <li
                  key={role}
                  className="group flex items-center gap-2 border border-cream-300 bg-cream-50 px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-ink-700 transition-colors hover:border-gold-500/50 hover:text-forest-950"
                >
                  <span
                    aria-hidden
                    className="h-1 w-1 rotate-45 bg-gold-500/70 transition-colors group-hover:bg-gold-600"
                  />
                  {role}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid max-w-xl grid-cols-2 gap-4 border-t border-cream-300 pt-5">
              <div>
                <p className="eyebrow text-ink-500">Based in</p>
                <p className="mt-1.5 text-sm font-medium text-forest-950">
                  Delhi | Uttarakhand | Chandigarh | Noida | Ludhiana
                </p>
              </div>
              <div>
                <p className="eyebrow text-ink-500">Format</p>
                <p className="mt-1.5 text-sm font-medium text-forest-950">
                  Private, one-to-one
                </p>
              </div>
            </div>

            <a href="/consultations" className="btn btn-gold mt-8">
              Book a session
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-cream-300 pt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-ink-500">Recognition & events</p>
              <h3 className="mt-2 max-w-xl font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.04] tracking-[-0.01em] text-forest-950">
                The work, in the room.
              </h3>
            </div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-ink-500">
              Awards, stages and studio visits — moments from the practice.
            </p>
          </div>

          <div className="mt-7">
            <RecognitionGrid />
          </div>
        </div>
      </div>
    </section>
  );
}
