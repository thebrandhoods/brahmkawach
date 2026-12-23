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

const shell = "mx-auto w-full max-w-[1120px] px-5 sm:px-8";
const card =
  "rounded-2xl border border-cream-300 bg-cream-50 shadow-[0_1px_2px_rgba(16,37,26,0.03)]";

export function Services() {
  return (
    <section id="consultations" className="relative">
      <div className={`${shell} py-10 sm:py-14`}>
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] md:items-end md:gap-12">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-600">
              Consultations
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.1rem,4vw,3rem)] leading-[1.02] tracking-[-0.01em] text-forest-950">
              Six ways to work together.
            </h2>
          </div>
          <div className="md:pb-1">
            <p className="max-w-md text-[0.88rem] leading-relaxed text-ink-500">
              Every session is private, one-to-one, and grounded in what you
              can act on. Choose the question you are carrying right now.
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-forest-950 underline decoration-gold-500/60 underline-offset-4 transition-colors hover:decoration-gold-500"
            >
              See the full profile on Instagram
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-forest-800 bg-forest-950 p-6 text-cream-50 shadow-[0_24px_60px_-40px_rgba(6,23,14,0.9)] sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(224,199,149,0.14),transparent_42%),radial-gradient(circle_at_88%_100%,rgba(63,143,108,0.16),transparent_46%)]"
          />
          <ZodiacWheel className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 text-gold-300/10" />

          <div className="relative grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-8">
            <div className="flex items-center gap-4">
              <Image
                src={images.portrait}
                alt=""
                width={96}
                height={96}
                className="h-14 w-14 shrink-0 rounded-full border border-gold-300/40 object-cover object-[50%_24%]"
              />
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-gold-300/80">
                  Private guidance
                </p>
                <p className="mt-1.5 font-display text-xl leading-none">
                  Chandan Girdhar
                </p>
                <p className="mt-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-cream-50/45">
                  Founder · Satva Vastu Studio
                </p>
              </div>
            </div>

            <div className="lg:border-l lg:border-cream-50/10 lg:pl-8">
              <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.35rem)] leading-[1.03] tracking-[-0.01em]">
                Not sure where to begin?
              </h3>
              <p className="mt-2 max-w-xl text-[0.86rem] leading-relaxed text-cream-50/65">
                Tell Chandan what you are carrying. He will point you to the
                session that fits, without a sales script.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <a
                href={studioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold-300 px-5 py-3 text-[0.8rem] font-semibold text-forest-950 transition-colors hover:bg-gold-200"
              >
                <WhatsApp className="h-4 w-4" />
                Ask on WhatsApp
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-cream-50/20 px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.13em] text-gold-200 transition-colors hover:border-gold-300/50 hover:text-gold-100"
              >
                Follow on Instagram
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <ul className="relative mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-cream-50/10 pt-5 text-[0.74rem] text-cream-50/60">
            <li className="flex items-center gap-2">
              <Users className="h-3.5 w-3.5 shrink-0 text-gold-400" />
              Private, one-to-one
            </li>
            <li className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-400" />
              By appointment
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" />
              Delhi | Uttarakhand | Chandigarh | Noida | Ludhiana
            </li>
            <li className="hidden sm:ml-auto sm:block">
              <Image
                src={images.mark}
                alt=""
                width={320}
                height={210}
                className="h-7 w-auto object-contain opacity-80"
              />
            </li>
          </ul>
        </div>

        <div className="mt-10 flex items-end justify-between gap-4 border-b border-cream-300 pb-3">
          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
            Choose your sitting
          </p>
          <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-ink-500/75">
            Six sessions
          </p>
        </div>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                  className={`group relative flex h-full flex-col rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
                    featured
                      ? "border-forest-800 bg-forest-950 text-cream-50 shadow-[0_24px_50px_-36px_rgba(6,23,14,0.85)]"
                      : `${card} text-forest-950 hover:border-forest-950/25 hover:shadow-card`
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-300 ${
                        featured
                          ? "border-gold-300/35 text-gold-300"
                          : "border-cream-300 bg-cream-100 text-gold-600 group-hover:border-gold-500/60"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    {service.tag ? (
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.13em] ${
                          featured
                            ? "border-gold-300/35 text-gold-300"
                            : "border-gold-600/35 text-gold-600"
                        }`}
                      >
                        {service.tag}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-5 font-display text-[1.45rem] leading-[1.05]">
                    {service.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[0.8rem] leading-relaxed ${
                      featured ? "text-cream-50/65" : "text-ink-500"
                    }`}
                  >
                    {service.description}
                  </p>

                  <div
                    className={`mt-5 border-t pt-4 ${
                      featured ? "border-cream-50/12" : "border-cream-200"
                    }`}
                  >
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="flex items-baseline gap-2">
                          <span className="font-display text-[1.55rem] leading-none tabular-nums">
                            {formatPrice(service.price)}
                          </span>
                          {service.compareAt ? (
                            <span
                              className={`text-[0.64rem] line-through ${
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
                            className={`mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.14em] ${
                              featured ? "text-gold-300/85" : "text-gold-600"
                            }`}
                          >
                            Save {formatPrice(savings)}
                          </p>
                        ) : null}
                      </div>

                      <span
                        className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[0.56rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                          featured
                            ? "bg-gold-300 text-forest-950 group-hover:bg-gold-200"
                            : "bg-forest-950 text-cream-50 group-hover:bg-forest-800"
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

        <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-cream-300 bg-cream-50 px-5 py-4 text-[0.78rem] leading-relaxed text-ink-500">
          <span>
            Sessions are confirmed after payment — secure checkout on Razorpay.
          </span>
          <a
            href={studioHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-forest-950 underline decoration-gold-500/60 underline-offset-4 transition-colors hover:decoration-gold-500"
          >
            Message the studio
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </p>
      </div>
    </section>
  );
}
