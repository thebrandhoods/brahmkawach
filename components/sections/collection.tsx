import { ArrowRight, ArrowUpRight, WhatsApp } from "@/components/icons";
import { Media } from "@/components/media";
import { SectionIntro } from "@/components/section-intro";
import {
  bracelets,
  contact,
  ritual,
  whatsappMessageHref,
  type Bracelet,
} from "@/lib/content";

function BraceletFallback({ name }: { name: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_38%,#1b4b33_0%,#0a2317_58%,#06170e_100%)]">
      <div aria-hidden className="stage-grid-fine absolute inset-0 opacity-40" />
      <div className="relative px-6 text-center">
        <span
          aria-hidden
          className="mx-auto block h-1.5 w-1.5 rotate-45 border border-gold-300/70"
        />
        <p className="mt-4 font-display text-2xl leading-tight text-cream-50">
          {name}
        </p>
        <p className="mt-2 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-gold-300/70">
          BrahmKawach
        </p>
      </div>
    </div>
  );
}

function BraceletCard({ bracelet }: { bracelet: Bracelet }) {
  return (
    <article className="group relative flex h-full flex-col border border-cream-300 bg-cream-50 transition-colors duration-300 hover:border-forest-950/35">
      <a
        href={whatsappMessageHref(
          `Hi Chandan, I would like to ask about the ${bracelet.name} bracelet — availability, sizing and gifting.`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-forest-900">
          <Media
            src={bracelet.image}
            alt={bracelet.imageAlt}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            tone="emerald"
            fallback={<BraceletFallback name={bracelet.name} />}
            className="h-full"
            imageClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />

          {bracelet.tag ? (
            <span className="absolute left-3 top-3 border border-cream-50/25 bg-forest-950/55 px-2 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-cream-50/90 backdrop-blur-sm">
              {bracelet.tag}
            </span>
          ) : null}

          <span
            aria-hidden
            className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between border border-cream-50/20 bg-forest-950/55 px-3 py-2 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-cream-50 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
          >
            Ask on WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5 text-gold-300" />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-[1.45rem] leading-none text-forest-950">
                {bracelet.name}
              </h3>
              <p className="mt-2 text-[0.55rem] font-semibold uppercase tracking-[0.15em] text-gold-600">
                {bracelet.property}
              </p>
            </div>
            <span
              aria-hidden
              className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-cream-300 text-forest-950 transition-colors duration-300 group-hover:border-gold-500 group-hover:bg-gold-300"
            >
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>

          <p className="mt-3 line-clamp-2 text-[0.8rem] leading-relaxed text-ink-500">
            {bracelet.description}
          </p>

          <span className="mt-auto flex items-center gap-2 border-t border-cream-300 pt-4 text-[0.56rem] font-semibold uppercase tracking-[0.15em] text-forest-950/70 transition-colors group-hover:text-forest-950">
            <WhatsApp className="h-3.5 w-3.5 text-gold-600" />
            Ask about this bracelet
          </span>
        </div>
      </a>
    </article>
  );
}

export function Collection() {
  return (
    <section
      id="shop"
      className="relative overflow-hidden border-t border-cream-300 bg-cream-100 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_18%,rgba(63,143,108,0.07),transparent_32%),radial-gradient(circle_at_92%_82%,rgba(201,169,112,0.1),transparent_34%)]"
      />

      <div className="container-page relative">
        <SectionIntro
          eyebrow="The bracelets"
          title="Wear the intention you want to live by."
          description="Eight hand-selected crystal bracelets, each chosen for a different intention. Start with what you need more of, not what photographs best."
          action={
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-dark"
            >
              Ask the studio
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {bracelets.map((bracelet) => (
            <BraceletCard key={bracelet.slug} bracelet={bracelet} />
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-5 border border-forest-950/15 bg-cream-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <p className="eyebrow text-gold-600">Not sure which stone?</p>
            <p className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.08] text-forest-950">
              Tell Chandan what you are carrying. He will point you to the
              bracelet that fits.
            </p>
          </div>
          <a
            href={whatsappMessageHref(
              "Hi Chandan, I would like help choosing the right bracelet.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-dark shrink-0"
          >
            <WhatsApp className="h-4 w-4" />
            Ask on WhatsApp
          </a>
        </div>

        <div className="mt-16 border-t border-cream-300 pt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-gold-600">The ritual</p>
              <h3 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.05] text-forest-950">
                How a bracelet becomes a practice.
              </h3>
            </div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-ink-500">
              Three quiet steps. No rush, and nothing to prove.
            </p>
          </div>

          <ol className="mt-6 grid gap-px border border-cream-300 bg-cream-300 sm:grid-cols-3">
            {ritual.map((step) => (
              <li
                key={step.title}
                className="group bg-cream-50 p-6 transition-colors hover:bg-cream-100"
              >
                <span
                  aria-hidden
                  className="block h-8 w-px bg-gold-500/45 transition-all duration-500 group-hover:h-12 group-hover:bg-gold-500/70"
                />
                <h4 className="mt-5 font-display text-xl leading-tight text-forest-950">
                  {step.title}
                </h4>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-500">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
