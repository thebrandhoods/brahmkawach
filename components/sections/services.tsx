import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Users,
  WhatsApp,
  serviceIcons,
} from "@/components/icons";
import { SectionIntro } from "@/components/section-intro";
import { ZodiacWheel } from "@/components/zodiac-wheel";
import {
  formatPrice,
  images,
  instagramUrl,
  payments,
  services,
  whatsappMessageHref,
} from "@/lib/content";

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
          action={
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-dark"
            >
              See the full profile on Instagram
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          }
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
                  <Image
                    src={images.mark}
                    alt=""
                    width={320}
                    height={210}
                    className="h-9 w-auto object-contain"
                  />
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Image
                    src={images.portrait}
                    alt=""
                    width={56}
                    height={56}
                    className="h-12 w-12 shrink-0 rounded-full border border-gold-300/40 object-cover"
                  />
                  <div>
                    <p className="font-display text-xl leading-none">
                      Chandan Girdhar
                    </p>
                    <p className="mt-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-cream-50/45">
                      Founder · Satva Vastu Studio
                    </p>
                  </div>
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
                    Delhi | Uttarakhand | Chandigarh | Noida | Ludhiana
                  </li>
                </ul>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-gold-200 transition-colors hover:text-gold-100"
                >
                  Follow on Instagram
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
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

            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon];
                const savings = service.compareAt
                  ? service.compareAt - service.price
                  : 0;
                const featured = Boolean(service.featured);

                return (
                  <li key={service.slug} id={`service-${service.slug}`}>
                    <a
                      href={payments.store}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Book ${service.title} on Razorpay`}
                      className={`group relative flex h-full flex-col border p-6 transition-all duration-300 hover:-translate-y-1 ${
                        featured
                          ? "border-forest-800 bg-forest-950 text-cream-50 shadow-[0_24px_60px_-40px_rgba(6,23,14,0.9)]"
                          : "border-cream-300 bg-cream-50 text-forest-950 hover:border-forest-950/30 hover:bg-cream-100 hover:shadow-card"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 ${
                          featured ? "bg-gold-300" : "bg-gold-500"
                        }`}
                      />

                      <div className="flex items-start justify-between gap-4">
                        <span
                          aria-hidden
                          className={`grid h-11 w-11 shrink-0 place-items-center border transition-colors duration-300 ${
                            featured
                              ? "border-gold-300/35 text-gold-300"
                              : "border-cream-300 text-gold-600 group-hover:border-gold-500/60 group-hover:bg-gold-300/20"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>

                        {service.tag ? (
                          <span
                            className={`border px-2 py-1 text-[0.48rem] font-semibold uppercase tracking-[0.14em] ${
                              featured
                                ? "border-gold-300/35 text-gold-300"
                                : "border-gold-600/35 text-gold-600"
                            }`}
                          >
                            {service.tag}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-5 font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-[1.02]">
                        {service.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-[0.82rem] leading-relaxed ${
                          featured ? "text-cream-50/65" : "text-ink-500"
                        }`}
                      >
                        {service.description}
                      </p>

                      <div
                        className={`mt-auto border-t pt-4 ${
                          featured ? "border-cream-50/12" : "border-cream-300"
                        }`}
                      >
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <p className="flex items-baseline gap-2">
                              <span className="font-display text-[1.6rem] leading-none tabular-nums">
                                {formatPrice(service.price)}
                              </span>
                              {service.compareAt ? (
                                <span
                                  className={`text-[0.66rem] line-through ${
                                    featured
                                      ? "text-cream-50/40"
                                      : "text-ink-500/70"
                                  }`}
                                >
                                  {formatPrice(service.compareAt)}
                                </span>
                              ) : null}
                            </p>
                            {savings > 0 ? (
                              <p
                                className={`mt-1 text-[0.48rem] font-semibold uppercase tracking-[0.15em] ${
                                  featured ? "text-gold-300/85" : "text-gold-600"
                                }`}
                              >
                                Save {formatPrice(savings)}
                              </p>
                            ) : null}
                          </div>

                          <span
                            className={`inline-flex min-h-9 items-center gap-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.15em] ${
                              featured
                                ? "text-gold-200"
                                : "text-forest-950/70 group-hover:text-forest-950"
                            }`}
                          >
                            Book
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] leading-relaxed text-ink-500">
              <span>
                Sessions are confirmed after payment — secure checkout on
                Razorpay.
              </span>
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
