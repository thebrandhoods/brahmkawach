import Image from "next/image";
import {
  ArrowRight,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  WhatsApp,
  YouTube,
} from "@/components/icons";
import {
  contact,
  facebookUrl,
  images,
  instagramUrl,
  youtubeUrl,
} from "@/lib/content";

export function ClosingCta() {
  return (
    <section
      id="begin"
      aria-labelledby="begin-heading"
      className="relative isolate overflow-hidden border-t border-gold-500/20 bg-forest-950 py-20 text-cream-50 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_16%,rgba(224,199,149,0.16),transparent_36%),radial-gradient(circle_at_16%_84%,rgba(63,143,108,0.15),transparent_40%)]"
      />
      <div aria-hidden className="stage-grid absolute inset-0 opacity-25" />
      <div
        aria-hidden
        className="noise pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
      />

      <div className="container-page relative grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-20">
        <div>
          <div className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold-300/40" />
            <p className="eyebrow text-cream-50/60">Begin here</p>
          </div>

          <h2
            id="begin-heading"
            className="mt-5 max-w-2xl font-display text-[clamp(2.8rem,5.6vw,4.8rem)] leading-[0.94] tracking-[-0.02em]"
          >
            Begin with{" "}
            <span className="italic text-gold-200">one question.</span>
          </h2>

          <p className="mt-6 max-w-lg text-[0.98rem] leading-relaxed text-cream-50/65">
            A bracelet, a chart, a room — or the decision you keep circling.
            Bring the question as it is. The studio will help you find the
            clearest place to start.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="/consultations" className="btn btn-gold">
              Book a consultation
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a href="#shop" className="link-quiet">
              Explore the collection
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-6 text-[0.72rem] leading-relaxed text-cream-50/45">
            Sessions are private, one-to-one, and held in confidence.
          </p>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute -inset-5 border border-gold-300/15" />
          <div
            aria-hidden
            className="animate-spin-slow absolute -right-16 -top-16 h-56 w-56 rounded-full border border-dashed border-gold-300/20"
          />
          <span
            aria-hidden
            className="absolute -right-3 -top-3 z-10 h-6 w-6 border-r border-t border-gold-300/50"
          />
          <span
            aria-hidden
            className="absolute -bottom-3 -left-3 z-10 h-6 w-6 border-b border-l border-gold-300/50"
          />

          <div className="relative border border-cream-50/15 bg-forest-900/80 p-6 backdrop-blur-md sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow text-gold-300/80">The studio</p>
                <p className="mt-2 font-display text-2xl leading-tight">
                  Satya Vastu Studio
                </p>
              </div>
              <Image
                src={images.mark}
                alt=""
                width={320}
                height={210}
                className="h-10 w-auto shrink-0 object-contain"
              />
            </div>

            <div aria-hidden className="mt-6 h-px bg-cream-50/10" />

            <ul className="mt-6 space-y-4 text-[0.86rem] text-cream-50/70">
              <li>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-cream-50"
                >
                  <WhatsApp className="h-4 w-4 shrink-0 text-gold-400" />
                  WhatsApp · {contact.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-cream-50"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneAltHref}
                  className="flex items-center gap-3 transition-colors hover:text-cream-50"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                  {contact.phoneAlt}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-gold-400" />
                {contact.location}
              </li>
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-cream-50"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-gold-400" />
                  @chandangirdharbb
                </a>
              </li>
              <li>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-cream-50"
                >
                  <Facebook className="h-4 w-4 shrink-0 text-gold-400" />
                  Facebook · Satvastustudio53
                </a>
              </li>
              <li>
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-cream-50"
                >
                  <YouTube className="h-4 w-4 shrink-0 text-gold-400" />
                  YouTube · @Satvavastustudio
                </a>
              </li>
            </ul>

            <div className="mt-7 border-t border-cream-50/10 pt-5">
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-cream-50/40">
                By appointment
              </p>
              <p className="mt-2 font-display text-xl italic leading-snug text-gold-200">
                A private conversation, held in confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
