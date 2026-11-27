import {
  ArrowUpRight,
  Calendar,
  LotusMark,
  MapPin,
  Users,
  WhatsApp,
  serviceIcons,
} from "@/components/icons";
import { SectionIntro } from "@/components/section-intro";
import { ZodiacWheel } from "@/components/zodiac-wheel";
import {
  formatPrice,
  services,
  whatsappMessageHref,
} from "@/lib/content";

const bookingHref = (title: string) =>
  whatsappMessageHref(
    `Hi Chandan, I would like to book the ${title} session. Could you share the next available time?`,
  );

const studioHref = whatsappMessageHref(
  "Hi Chandan, I would like some help choosing the right consultation.",
);

export function Services() {
  return (
    <section
      id="consultations"
      className="relative overflow-hidden bg-cream-50 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_92%_12%,rgba(201,169,112,0.12),transparent_30%),radial-gradient(circle_at_4%_90%,rgba(63,143,108,0.07),transparent_32%)]"
      />

      <div className="container-page relative">
        <SectionIntro
          eyebrow="Consultations"
          title="Six ways to work together."
          description="Every session is private, one-to-one, and grounded in what you can act on. Choose the question you are carrying right now."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-14">
          <aside className="lg:sticky lg:top-28">
            <div className="relative overflow-hidden border border-forest-800 bg-forest-950 p-7 text-cream-50 sm:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(224,199,149,0.14),transparent_42%),radial-gradient(circle_at_88%_100%,rgba(63,143,108,0.16),transparent_46%)]"
              />
              <ZodiacWheel className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 text-gold-300/15" />

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow text-gold-300/80">
                    Private guidance
                  </p>
                  <LotusMark className="h-8 w-8 shrink-0 text-gold-300" />
                </div>

                <h3 className="mt-6 font-display text-[clamp(1.9rem,2.8vw,2.5rem)] leading-[1.03] tracking-[-0.01em]">
                  Not sure where to begin?
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-cream-50/65">
                  Tell Chandan what you are carrying. He will point you to the
                  session that fits, without a sales script.
                </p>

                <a
                  href={studioHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold mt-7 w-full"
                >
                  <WhatsApp className="h-4 w-4" />
                  Ask on WhatsApp
                </a>

                <ul className="mt-8 space-y-3.5 border-t border-cream-50/10 pt-6 text-[0.78rem] text-cream-50/60">
                  <li className="flex items-center gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center border border-cream-50/15 text-gold-400">
                      <Users className="h-3.5 w-3.5" />
                    </span>
                    Private, one-to-one
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center border border-cream-50/15 text-gold-400">
                      <Calendar className="h-3.5 w-3.5" />
                    </span>
                    By appointment
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center border border-cream-50/15 text-gold-400">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    New Delhi, India
                  </li>
                </ul>
              </div>
            </div>
          </aside>

          <div>
            <div className="flex items-end justify-between gap-4 border-b border-forest-950/15 pb-3">
              <p className="eyebrow text-ink-500">Choose your sitting</p>
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-500/75">
                Six sessions
              </p>
            </div>

            <ul>
              {services.map((service) => {
                const Icon = serviceIcons[service.icon];
                const savings = service.compareAt
                  ? service.compareAt - service.price
                  : 0;

                return (
                  <li
                    key={service.slug}
                    id={`service-${service.slug}`}
                    className="group relative border-b border-cream-300"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-gold-300 transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />

                    <a
                      href={bookingHref(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Book ${service.title} on WhatsApp`}
                      className="relative flex flex-col gap-4 px-2 py-6 transition-colors duration-300 group-hover:bg-forest-950 sm:flex-row sm:items-center sm:gap-6 sm:px-4 sm:py-7"
                    >
                      <div className="flex min-w-0 items-start gap-4 sm:flex-1">
                        <span
                          aria-hidden
                          className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center border border-cream-300 text-gold-600 transition-colors duration-300 group-hover:border-gold-300/35 group-hover:text-gold-300 sm:mt-0"
                        >
                          <Icon className="h-5 w-5" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                            <h3 className="font-display text-[clamp(1.45rem,2.4vw,1.85rem)] leading-tight text-forest-950 transition-colors duration-300 group-hover:text-cream-50">
                              {service.title}
                            </h3>
                            {service.tag ? (
                              <span className="border border-gold-600/35 px-2 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-gold-600 transition-colors duration-300 group-hover:border-gold-300/40 group-hover:text-gold-300">
                                {service.tag}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-2 max-w-lg text-[0.84rem] leading-relaxed text-ink-500 transition-colors duration-300 group-hover:text-cream-50/65">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex w-full items-end justify-between gap-4 pl-[3.75rem] sm:w-auto sm:shrink-0 sm:flex-col sm:items-end sm:gap-2 sm:pl-0 sm:text-right">
                        <div>
                          <p className="flex items-baseline gap-2 text-forest-950 transition-colors duration-300 group-hover:text-cream-50 sm:justify-end">
                            <span className="font-display text-[1.55rem] leading-none tabular-nums">
                              {formatPrice(service.price)}
                            </span>
                            {service.compareAt ? (
                              <span className="text-[0.68rem] text-ink-500/80 line-through transition-colors duration-300 group-hover:text-cream-50/45">
                                {formatPrice(service.compareAt)}
                              </span>
                            ) : null}
                          </p>
                          {savings > 0 ? (
                            <p className="mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-gold-600 transition-colors duration-300 group-hover:text-gold-300 sm:text-right">
                              Save {formatPrice(savings)}
                            </p>
                          ) : null}
                        </div>

                        <span className="inline-flex min-h-9 items-center gap-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-forest-950/65 transition-colors duration-300 group-hover:text-gold-300">
                          <WhatsApp className="h-3.5 w-3.5" />
                          Book
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] leading-relaxed text-ink-500">
              <span>All sessions are confirmed directly on WhatsApp.</span>
              <a
                href={studioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-forest-950 underline decoration-gold-500/50 underline-offset-4 transition-colors hover:decoration-gold-500"
              >
                Message the studio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
