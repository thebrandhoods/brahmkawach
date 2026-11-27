"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUp,
  FacebookBrand,
  InstagramBrand,
  MapPin,
  Phone,
  WhatsApp,
  YouTubeBrand,
} from "@/components/icons";
import {
  consultations,
  contact,
  facebookUrl,
  images,
  instagramUrl,
  youtubeUrl,
} from "@/lib/content";

const socials = [
  { label: "Instagram", href: instagramUrl, Icon: InstagramBrand },
  { label: "Facebook", href: facebookUrl, Icon: FacebookBrand },
  { label: "YouTube", href: youtubeUrl, Icon: YouTubeBrand },
] as const;

const explore = [
  { label: "Home", href: "#home" },
  { label: "Bracelets", href: "#shop" },
  { label: "Consultations", href: "/consultations" },
  { label: "Reels", href: "#reels" },
  { label: "About", href: "#about" },
] as const;

export function SiteFooter({ year }: { year: number }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionHref = (href: string) =>
    isHome || !href.startsWith("#") ? href : `/${href}`;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-gold-500/15 bg-forest-950 text-cream-50"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(224,199,149,0.11),transparent_32%),radial-gradient(circle_at_86%_78%,rgba(63,143,108,0.1),transparent_36%)]"
      />

      <div className="container-page relative py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.7fr_0.85fr_1fr] lg:gap-10">
          <div>
            <a
              href={isHome ? "#home" : "/"}
              className="group flex items-center gap-3"
            >
              <Image
                src={images.mark}
                alt=""
                width={320}
                height={210}
                className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <span className="leading-none">
                <span className="block font-display text-2xl tracking-wide">
                  BrahmKawach
                </span>
                <span className="mt-1.5 block text-[0.47rem] tracking-[0.32em] text-cream-50/50">
                  BY SATVA VASTU STUDIO
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-xs text-[0.85rem] leading-relaxed text-cream-50/60">
              Natural crystal bracelets and private Vedic guidance from Satya
              Vastu Studio, New Delhi.
            </p>

            <Image
              src={images.logo}
              alt="Satva Vastu Studio"
              width={1881}
              height={836}
              className="mt-6 h-12 w-auto opacity-90"
            />

            <p className="mt-6 flex items-center gap-3 text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-gold-300/65">
              <span aria-hidden className="h-px w-6 bg-gold-300/35" />
              By appointment · New Delhi
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-gold-300/80">
              Explore
            </h2>
            <ul className="mt-4 space-y-1 text-[0.84rem] text-cream-50/65">
              {explore.map((item) => (
                <li key={item.label}>
                  <a
                    href={sectionHref(item.href)}
                    className="inline-flex min-h-8 items-center transition-colors hover:text-cream-50"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Consultations">
            <h2 className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-gold-300/80">
              Consultations
            </h2>
            <ul className="mt-4 space-y-1 text-[0.84rem] text-cream-50/65">
              {consultations.map((item) => (
                <li key={item.label}>
                  <a
                    href={sectionHref(item.href)}
                    className="inline-flex min-h-8 items-center transition-colors hover:text-cream-50"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-gold-300/80">
              Studio
            </h2>
            <ul className="mt-4 space-y-3.5 text-[0.84rem] text-cream-50/65">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>
                  {contact.studio}
                  <br />
                  {contact.location}
                </span>
              </li>
              <li>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-cream-50"
                >
                  <WhatsApp className="h-4 w-4 shrink-0 text-gold-400" />
                  WhatsApp · {contact.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-cream-50"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneAltHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-cream-50"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                  {contact.phoneAlt}
                </a>
              </li>
            </ul>

            <div className="mt-5 border-t border-cream-50/10 pt-4">
              <p className="text-[0.54rem] font-semibold uppercase tracking-[0.2em] text-cream-50/40">
                Follow the studio
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`BrahmKawach on ${label}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-cream-50/15 text-cream-50/70 transition-colors hover:border-gold-300/60 hover:bg-gold-300 hover:text-forest-950"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <a
              href="/consultations"
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-gold-200 transition-colors hover:text-gold-100"
            >
              Book a consultation
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream-50/10 pt-6 text-[0.72rem] text-cream-50/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} BrahmKawach by Satya Vastu Studio. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <span>{contact.location}</span>
            <a
              href={isHome ? "#home" : "/"}
              className="inline-flex min-h-8 items-center gap-1.5 transition-colors hover:text-cream-50"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none relative -mb-2 select-none overflow-hidden"
      >
        <p className="mask-fade-b whitespace-nowrap text-center font-display text-[clamp(4.2rem,15vw,13rem)] leading-[0.72] tracking-[-0.045em] text-cream-50/[0.055]">
          BrahmKawach
        </p>
      </div>
    </footer>
  );
}
