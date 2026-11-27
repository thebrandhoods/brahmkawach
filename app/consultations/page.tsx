import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Compass,
  Hash,
  LotusMark,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkle,
  Sun,
  Users,
  WhatsApp,
} from "@/components/icons";
import { Media } from "@/components/media";
import { RecognitionGrid } from "@/components/recognition-grid";
import { Services } from "@/components/sections/services";
import { SectionIntro } from "@/components/section-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZodiacWheel } from "@/components/zodiac-wheel";
import { contact, formatPrice, images } from "@/lib/content";
import { askHref, bookHref, consultingProfile } from "@/lib/consulting";
import { getCurrentYear } from "@/lib/site";

const siteUrl = "https://brahmkawach.com";

export const metadata: Metadata = {
  title: "Chandan Girdhar — Astrologer, Numerologist & Vastu Consultant",
  description:
    "Book a private consultation with Chandan Girdhar — astrology, advanced numerology, Vastu, aura reading and spiritual guidance. 15-minute online sessions, ₹11,000 excl. GST.",
  keywords: [
    "Chandan Girdhar",
    "online astrologer",
    "numerologist",
    "Vastu consultant",
    "astrology consultation",
    "numerology consultation",
    "aura reading",
    "spiritual guidance",
    "Satva Vastu Studio",
  ],
  alternates: { canonical: "/consultations" },
  openGraph: {
    type: "profile",
    url: `${siteUrl}/consultations`,
    siteName: "BrahmKawach",
    title: "Chandan Girdhar — Private Astrology, Numerology & Vastu Consultations",
    description:
      "Personalized guidance for life, relationships, career, business, numbers, energy and spiritual concerns. Book a 15-minute consultation.",
    locale: "en_IN",
    images: [
      {
        url: images.portrait,
        width: 960,
        height: 1280,
        alt: "Chandan Girdhar, astrologer, numerologist and Vastu consultant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chandan Girdhar — Private Astrology, Numerology & Vastu Consultations",
    description:
      "Personalized guidance for life, relationships, career, business, numbers, energy and spiritual concerns.",
    images: [images.portrait],
  },
};

const specialtyIcons = [
  Hash,
  Sun,
  Compass,
  ShieldCheck,
  Sparkle,
  LotusMark,
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `${consultingProfile.name} — Consultations`,
  url: `${siteUrl}/consultations`,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/consultations#chandan-girdhar`,
    name: consultingProfile.name,
    jobTitle: consultingProfile.roles.join(", "),
    description: consultingProfile.tagline,
    image: `${siteUrl}${images.portrait}`,
    url: `${siteUrl}/consultations`,
    worksFor: {
      "@type": "Organization",
      name: "Satva Vastu Studio",
      url: siteUrl,
    },
    knowsLanguage: [...consultingProfile.languages],
    award: [
      "Iconic Honorary Doctorate Award, Iconic Peace Award Council, 2025–26",
      "Astro Mahesh honour, Times Internet Astro Mahesh Conclave",
    ],
    makesOffer: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: consultingProfile.price,
      availability: "https://schema.org/InStock",
      itemOffered: {
        "@type": "Service",
        name: "Private consultation with Chandan Girdhar",
        description:
          "A 15-minute private consultation covering astrology, numerology, Vastu, aura reading and spiritual guidance.",
      },
    },
  },
};

function Rule({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span
      aria-hidden
      className={`mt-5 block h-px w-14 ${
        tone === "dark" ? "bg-gold-300/45" : "bg-gold-500/45"
      }`}
    />
  );
}

export default async function ConsultationsPage() {
  const year = await getCurrentYear();

  return (
    <>
      <SiteHeader />

      <main id="main" className="flex-1">
        <section
          id="profile"
          className="relative isolate overflow-hidden border-b border-gold-500/15 bg-forest-950 text-cream-50"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_16%,rgba(224,199,149,0.12),transparent_34%),radial-gradient(circle_at_86%_84%,rgba(63,143,108,0.16),transparent_42%)]"
          />
          <div aria-hidden className="stage-grid absolute inset-0 opacity-20" />
          <div
            aria-hidden
            className="noise pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay"
          />

          <div className="container-page relative">
            <div className="grid gap-14 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
              <div>
                <Link
                  href="/"
                  className="inline-flex min-h-8 items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-cream-50/50 transition-colors hover:text-cream-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to BrahmKawach
                </Link>

                <div className="mt-8 flex items-center gap-3">
                  <span aria-hidden className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold-300 opacity-50" />
                    <span className="relative h-2 w-2 rounded-full bg-gold-300" />
                  </span>
                  <p className="eyebrow text-gold-300/85">
                    {consultingProfile.verified}
                  </p>
                </div>

                <h1 className="mt-4 font-display text-[clamp(3.4rem,7vw,6rem)] leading-[0.88] tracking-[-0.03em] text-cream-50 text-shadow-hero">
                  Chandan{" "}
                  <span className="italic text-gold-200">Girdhar</span>
                </h1>

                <p className="mt-5 max-w-2xl font-display text-[clamp(1.2rem,2vw,1.7rem)] italic leading-[1.25] text-cream-50/80">
                  {consultingProfile.roles.join(" · ")}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem]">
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="text-[0.68rem] tracking-[0.12em] text-gold-300"
                    >
                      ★★★★★
                    </span>
                    <span className="font-semibold text-cream-50">
                      {consultingProfile.rating}
                    </span>
                    <span className="text-cream-50/55">
                      ({consultingProfile.reviews} reviews)
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="hidden h-3 w-px bg-cream-50/20 sm:block"
                  />
                  <span className="text-cream-50/55">
                    {consultingProfile.consultationCount} consultations
                  </span>
                </div>

                <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-cream-50/70">
                  {consultingProfile.tagline}
                </p>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {consultingProfile.specialties.map((specialty) => (
                    <li
                      key={specialty.title}
                      className="border border-cream-50/15 bg-white/[0.035] px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-cream-50/70"
                    >
                      {specialty.title}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={bookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold min-h-12 px-6 text-[0.76rem]"
                  >
                    <WhatsApp className="h-4 w-4" />
                    Book it — {formatPrice(consultingProfile.price)}
                  </a>
                  <a
                    href={askHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light min-h-12"
                  >
                    Ask a question
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-cream-50/40">
                  {consultingProfile.duration} · {consultingProfile.gstNote} ·
                  Private, one-to-one
                </p>
              </div>

              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                <ZodiacWheel className="animate-spin-slow pointer-events-none absolute -inset-10 hidden text-gold-300/10 sm:block" />

                <span
                  aria-hidden
                  className="absolute -left-3 -top-3 z-10 h-7 w-7 border-l border-t border-gold-300/55"
                />
                <span
                  aria-hidden
                  className="absolute -bottom-3 -right-3 z-10 h-7 w-7 border-b border-r border-gold-300/55"
                />

                <div className="relative border border-gold-300/25 bg-forest-900 p-2.5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
                  <Media
                    src={images.portrait}
                    alt="Chandan Girdhar, astrologer, numerologist and Vastu consultant"
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 448px, 100vw"
                    priority
                    tone="portrait"
                    className="aspect-[4/5]"
                    imageClassName="object-cover object-[50%_24%]"
                  />

                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-2.5 bg-linear-to-t from-forest-950/70 via-transparent to-forest-950/20"
                  />

                  <div className="absolute left-5 top-5 border border-cream-50/15 bg-forest-950/70 px-3 py-2 backdrop-blur-sm">
                    <Image
                      src={images.logo}
                      alt="Satva Vastu Studio"
                      width={1881}
                      height={836}
                      className="h-7 w-auto object-contain"
                    />
                  </div>

                  <div className="absolute inset-x-5 bottom-5 border border-cream-50/15 bg-forest-950/85 p-4 backdrop-blur-md">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="eyebrow text-gold-300/80">
                          Private consultation
                        </p>
                        <p className="mt-1.5 font-display text-2xl leading-none">
                          {consultingProfile.duration}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-2xl leading-none tabular-nums">
                          {formatPrice(consultingProfile.price)}
                        </p>
                        <p className="mt-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-cream-50/40">
                          {consultingProfile.gstNote}
                        </p>
                      </div>
                    </div>

                    <a
                      href={bookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex min-h-10 items-center justify-between gap-3 border-t border-cream-50/10 pt-3 text-[0.58rem] font-semibold uppercase tracking-[0.15em] text-gold-200 transition-colors hover:text-gold-100"
                    >
                      Book it on WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-px border-t border-cream-50/10 py-5 sm:grid-cols-4">
              {[
                ...consultingProfile.stats,
                {
                  value: String(consultingProfile.rating),
                  label: "Rating",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="px-1 py-2 sm:border-l sm:border-cream-50/10 sm:px-5 sm:first:border-l-0 sm:first:pl-0"
                >
                  <dt className="text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-cream-50/40">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl leading-none text-cream-50">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="relative overflow-hidden bg-cream-100 py-16 sm:py-20 lg:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_8%,rgba(201,169,112,0.13),transparent_30%),radial-gradient(circle_at_6%_86%,rgba(63,143,108,0.07),transparent_34%)]"
          />

          <div className="container-page relative">
            <SectionIntro
              eyebrow="The consultation"
              title="A reading of the whole situation, not one corner of it."
              description="Astrology, numerology, Vastu and energy work are read together, so the guidance can meet the life you are actually living."
            />

            <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16">
              <article className="space-y-14">
                <section aria-labelledby="about-heading">
                  <p className="eyebrow text-gold-600">About</p>
                  <h2
                    id="about-heading"
                    className="mt-3 font-display text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.03] tracking-[-0.01em] text-forest-950"
                  >
                    Guidance that begins with your situation.
                  </h2>
                  <Rule />

                  <div className="mt-6 space-y-4">
                    {consultingProfile.about.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="max-w-2xl text-[0.94rem] leading-relaxed text-ink-700"
                      >
                        {paragraph}
                      </p>
                    ))}
                    <p className="max-w-2xl text-[0.94rem] leading-relaxed text-ink-700">
                      His work has been recognised at the Iconic Peace Award
                      Council and on the Astro Mahesh Conclave stage, with
                      studio visits from celebrity guests.
                    </p>
                  </div>
                </section>

                <section aria-labelledby="recognition-heading">
                  <p className="eyebrow text-gold-600">Recognition & events</p>
                  <h2
                    id="recognition-heading"
                    className="mt-3 font-display text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.03] tracking-[-0.01em] text-forest-950"
                  >
                    The work, in the room.
                  </h2>
                  <Rule />

                  <p className="mt-5 max-w-2xl text-[0.94rem] leading-relaxed text-ink-700">
                    Awards, stages and studio visits — a few moments from the
                    practice, with the people who have shared the room.
                  </p>

                  <div className="mt-7">
                    <RecognitionGrid dense />
                  </div>
                </section>

                <section
                  aria-labelledby="numerology-heading"
                  className="border-t border-cream-300 pt-10"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold-500/35 text-gold-600">
                      <Hash className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="eyebrow text-gold-600">
                        Speciality · Numbers
                      </p>
                      <h2
                        id="numerology-heading"
                        className="mt-2 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.03] tracking-[-0.01em] text-forest-950"
                      >
                        {consultingProfile.numerology.title}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-[0.94rem] leading-relaxed text-ink-700">
                    {consultingProfile.numerology.intro}
                  </p>
                  <p className="mt-4 text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-forest-950">
                    {consultingProfile.numerology.lead}
                  </p>

                  <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {consultingProfile.numerology.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[0.86rem] leading-relaxed text-ink-700"
                      >
                        <span
                          aria-hidden
                          className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rotate-45 border border-gold-500/70"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 max-w-2xl border-l border-gold-500/50 pl-5 text-[0.86rem] leading-relaxed text-ink-500">
                    {consultingProfile.numerology.note}
                  </p>
                </section>

                <div className="grid gap-4 md:grid-cols-2">
                  <section
                    aria-labelledby="astrology-heading"
                    className="border border-cream-300 bg-cream-50 p-6 sm:p-7"
                  >
                    <Sun className="h-6 w-6 text-gold-600" />
                    <h2
                      id="astrology-heading"
                      className="mt-4 font-display text-[1.9rem] leading-tight text-forest-950"
                    >
                      {consultingProfile.astrology.title}
                    </h2>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-500">
                      {consultingProfile.astrology.intro}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-cream-300 pt-5">
                      {consultingProfile.astrology.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-[0.84rem] leading-relaxed text-ink-700"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.4rem] h-1 w-1 shrink-0 rotate-45 bg-gold-500/75"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section
                    aria-labelledby="vastu-heading"
                    className="border border-cream-300 bg-cream-50 p-6 sm:p-7"
                  >
                    <Compass className="h-6 w-6 text-gold-600" />
                    <h2
                      id="vastu-heading"
                      className="mt-4 font-display text-[1.9rem] leading-tight text-forest-950"
                    >
                      {consultingProfile.vastu.title}
                    </h2>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-500">
                      {consultingProfile.vastu.intro}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-cream-300 pt-5">
                      {consultingProfile.vastu.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-[0.84rem] leading-relaxed text-ink-700"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.4rem] h-1 w-1 shrink-0 rotate-45 bg-gold-500/75"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <section aria-labelledby="spiritual-heading">
                  <p className="eyebrow text-gold-600">Energy & spiritual care</p>
                  <h2
                    id="spiritual-heading"
                    className="mt-3 font-display text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.03] tracking-[-0.01em] text-forest-950"
                  >
                    The quieter work.
                  </h2>
                  <Rule />

                  <div className="mt-6 grid gap-px border border-cream-300 bg-cream-300 sm:grid-cols-2">
                    {consultingProfile.spiritual.map((item, index) => (
                      <article
                        key={item.title}
                        className="bg-cream-50 p-6 transition-colors hover:bg-cream-100"
                      >
                        <span className="text-[0.58rem] font-semibold tabular-nums tracking-[0.16em] text-gold-600">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-3 font-display text-[1.45rem] leading-tight text-forest-950">
                          {item.title}
                        </h3>
                        <div className="mt-3 space-y-3">
                          {item.paragraphs.map((paragraph) => (
                            <p
                              key={paragraph}
                              className="text-[0.82rem] leading-relaxed text-ink-500"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>

                <section
                  aria-labelledby="why-heading"
                  className="relative overflow-hidden border border-forest-800 bg-forest-950 p-7 text-cream-50 sm:p-9"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_10%,rgba(224,199,149,0.14),transparent_38%)]"
                  />
                  <ZodiacWheel className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 text-gold-300/10" />

                  <div className="relative">
                    <p className="eyebrow text-gold-300/80">Why consult</p>
                    <h2
                      id="why-heading"
                      className="mt-3 max-w-lg font-display text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.03] text-cream-50"
                    >
                      Why consult with Chandan Girdhar?
                    </h2>
                    <Rule tone="dark" />

                    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {consultingProfile.why.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-[0.86rem] leading-relaxed text-cream-50/70"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rotate-45 border border-gold-300/70"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section aria-labelledby="languages-heading">
                  <p className="eyebrow text-gold-600">Languages</p>
                  <h2
                    id="languages-heading"
                    className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.03] tracking-[-0.01em] text-forest-950"
                  >
                    Consultations available in
                  </h2>
                  <Rule />

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {consultingProfile.languages.map((language) => (
                      <li
                        key={language}
                        className="border border-cream-300 bg-cream-50 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-forest-950"
                      >
                        {language}
                      </li>
                    ))}
                  </ul>
                </section>

                <section
                  aria-labelledby="approach-heading"
                  className="border-t border-cream-300 pt-10"
                >
                  <p className="eyebrow text-gold-600">A personal approach</p>
                  <h2
                    id="approach-heading"
                    className="mt-3 font-display text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.03] tracking-[-0.01em] text-forest-950"
                  >
                    Every person, every name, every number is different.
                  </h2>
                  <Rule />

                  <div className="mt-6 space-y-4">
                    {consultingProfile.approach.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="max-w-2xl text-[0.94rem] leading-relaxed text-ink-700"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 flex items-start gap-5 border border-cream-300 bg-cream-50 p-6">
                    <Image
                      src={images.mark}
                      alt=""
                      width={320}
                      height={210}
                      className="hidden h-12 w-auto shrink-0 object-contain sm:block"
                    />
                    <div>
                      <p className="font-display text-2xl leading-none text-forest-950">
                        {consultingProfile.signature.name}
                      </p>
                      <p className="mt-2 text-[0.62rem] font-semibold uppercase leading-relaxed tracking-[0.12em] text-gold-600">
                        {consultingProfile.signature.line}
                      </p>
                      <p className="mt-3 text-[0.8rem] leading-relaxed text-ink-500">
                        {consultingProfile.signature.note}
                      </p>
                    </div>
                  </div>
                </section>
              </article>

              <aside className="space-y-5">
                <div className="relative overflow-hidden border border-forest-800 bg-forest-950 p-6 text-cream-50 sm:p-7">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(224,199,149,0.14),transparent_42%),radial-gradient(circle_at_88%_100%,rgba(63,143,108,0.16),transparent_46%)]"
                  />

                  <div className="relative">
                    <p className="eyebrow text-gold-300/80">Book a sitting</p>
                    <div className="mt-4 flex items-end justify-between gap-4">
                      <p className="font-display text-[2.6rem] leading-none tabular-nums">
                        {formatPrice(consultingProfile.price)}
                      </p>
                      <p className="pb-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-cream-50/45">
                        {consultingProfile.duration}
                      </p>
                    </div>
                    <p className="mt-2 text-[0.68rem] text-cream-50/45">
                      {consultingProfile.gstNote} · Private, one-to-one
                    </p>

                    <div aria-hidden className="mt-5 h-px bg-cream-50/10" />

                    <ul className="mt-5 space-y-3 text-[0.8rem] text-cream-50/65">
                      <li className="flex items-start gap-2.5">
                        <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                        Personalized one-to-one consultation
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                        By appointment, online
                      </li>
                      <li className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                        {contact.location}
                      </li>
                    </ul>

                    <a
                      href={bookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-gold mt-6 w-full"
                    >
                      <WhatsApp className="h-4 w-4" />
                      Book it
                    </a>

                    <a
                      href={askHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex min-h-11 items-center justify-center gap-2 border border-cream-50/20 px-4 text-[0.6rem] font-semibold uppercase tracking-[0.13em] text-cream-50/75 transition-colors hover:border-gold-300/50 hover:text-cream-50"
                    >
                      Ask a question first
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={contact.phoneHref}
                      className="mt-4 flex min-h-9 items-center justify-center gap-2 text-[0.68rem] text-cream-50/45 transition-colors hover:text-cream-50/75"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {contact.phone}
                    </a>
                  </div>
                </div>

                <div className="border border-cream-300 bg-cream-50 p-6">
                  <p className="eyebrow text-gold-600">Specialties</p>
                  <ul className="mt-4 divide-y divide-cream-300">
                    {consultingProfile.specialties.map((specialty, index) => {
                      const Icon = specialtyIcons[index] ?? Sparkle;

                      return (
                        <li
                          key={specialty.title}
                          className="flex gap-3 py-3.5 first:pt-0 last:pb-0"
                        >
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                          <div>
                            <p className="text-[0.8rem] font-semibold leading-snug text-forest-950">
                              {specialty.title}
                            </p>
                            <p className="mt-1 text-[0.72rem] leading-relaxed text-ink-500">
                              {specialty.note}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="border border-cream-300 bg-cream-100 p-6 text-center">
                  <Image
                    src={images.logo}
                    alt="Satva Vastu Studio"
                    width={1881}
                    height={836}
                    className="mx-auto h-14 w-auto"
                  />
                  <p className="mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                    {contact.studio} · {contact.location}
                  </p>
                  <Link
                    href="/#shop"
                    className="mt-4 inline-flex min-h-9 items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-forest-950 transition-colors hover:text-gold-600"
                  >
                    Explore the bracelets
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section
          id="testimonials"
          className="relative overflow-hidden border-t border-cream-300 bg-cream-50 py-16 sm:py-20"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(201,169,112,0.1),transparent_30%)]"
          />

          <div className="container-page relative">
            <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-8 bg-gold-500/45" />
                  <p className="eyebrow text-ink-500">Client testimonials</p>
                </div>
                <h2 className="mt-4 max-w-xl font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.01em] text-forest-950">
                  Real feedback from people who consulted with Chandan Girdhar.
                </h2>
              </div>

              <div className="flex items-center gap-5 border border-cream-300 bg-cream-100 px-5 py-4">
                <p className="font-display text-4xl leading-none text-forest-950">
                  {consultingProfile.rating}
                </p>
                <div>
                  <p
                    aria-hidden
                    className="text-[0.7rem] tracking-[0.12em] text-gold-600"
                  >
                    ★★★★★
                  </p>
                  <p className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-500">
                    {consultingProfile.reviews} reviews ·{" "}
                    {consultingProfile.consultationCount} consultations
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {consultingProfile.testimonials.map((testimonial) => (
                <li
                  key={testimonial.name}
                  className="flex h-full flex-col border border-cream-300 bg-cream-100 p-6 transition-colors hover:border-forest-950/20"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden
                      className="text-[0.68rem] tracking-[0.12em] text-gold-600"
                    >
                      ★★★★★
                    </span>
                    <span className="text-[0.52rem] font-semibold uppercase tracking-[0.13em] text-ink-500/75">
                      {testimonial.meta}
                    </span>
                  </div>

                  <blockquote className="mt-5 flex-1">
                    <p className="font-display text-[1.18rem] leading-[1.45] text-forest-950">
                      “{testimonial.quote}”
                    </p>
                  </blockquote>

                  <footer className="mt-6 flex items-center gap-3 border-t border-cream-300 pt-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold-500/40 bg-gold-300/15 text-[0.6rem] font-semibold text-gold-600">
                      {testimonial.initials}
                    </span>
                    <div>
                      <p className="text-[0.78rem] font-semibold text-forest-950">
                        {testimonial.name}
                      </p>
                      <p className="mt-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                        Consulted Chandan Girdhar
                      </p>
                    </div>
                  </footer>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Services />

        <section
          aria-labelledby="book-heading"
          className="relative isolate overflow-hidden border-t border-gold-500/20 bg-forest-950 py-16 text-cream-50 sm:py-20"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(224,199,149,0.16),transparent_36%),radial-gradient(circle_at_14%_84%,rgba(63,143,108,0.15),transparent_40%)]"
          />
          <div aria-hidden className="stage-grid absolute inset-0 opacity-25" />

          <div className="container-page relative grid gap-9 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold-300/40" />
                <p className="eyebrow text-cream-50/60">Book your sitting</p>
              </div>
              <h2
                id="book-heading"
                className="mt-4 max-w-2xl font-display text-[clamp(2.5rem,5vw,4.1rem)] leading-[0.96] tracking-[-0.02em]"
              >
                One conversation.{" "}
                <span className="italic text-gold-200">A clearer next step.</span>
              </h2>
              <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-cream-50/65">
                Bring the question as it is — career, business, marriage,
                family, numbers, a home, or a feeling you cannot quite name.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={bookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold min-h-12 px-6 text-[0.76rem]"
              >
                <WhatsApp className="h-4 w-4" />
                Book it — {formatPrice(consultingProfile.price)}
              </a>
              <Link href="/#shop" className="btn btn-outline-light min-h-12">
                Explore the bracelets
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <p className="text-center text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-cream-50/40 lg:text-right">
                {consultingProfile.duration} · {consultingProfile.gstNote}
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter year={year} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
