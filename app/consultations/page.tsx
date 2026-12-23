import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Hash,
  LotusMark,
  ShieldCheck,
  Sparkle,
  Sun,
  WhatsApp,
} from "@/components/icons";
import { RecognitionGrid } from "@/components/recognition-grid";
import { Services } from "@/components/sections/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { contact, formatPrice, images, payments } from "@/lib/content";
import { askHref, consultingProfile, studioHref } from "@/lib/consulting";
import { getCurrentYear } from "@/lib/site";

const siteUrl = "https://brahmkawach.com";

export const metadata: Metadata = {
  title: "Chandan Girdhar — Astrologer, Numerologist & Vastu Consultant",
  description:
    "Book a private consultation with Chandan Girdhar — astrology, advanced numerology, Vastu, aura reading and spiritual guidance. 15-minute online sessions, starting at ₹11,000 including GST.",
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
        url: images.logo,
        width: 1881,
        height: 836,
        alt: "Satva Vastu Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chandan Girdhar — Private Astrology, Numerology & Vastu Consultations",
    description:
      "Personalized guidance for life, relationships, career, business, numbers, energy and spiritual concerns.",
    images: [images.logo],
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
      "Dr Ajay Bhambi ji — Astro Maha Sangram honour",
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

const shell = "mx-auto w-full max-w-[1120px] px-5 sm:px-8";
const card =
  "rounded-2xl border border-cream-300 bg-cream-50 shadow-[0_1px_2px_rgba(16,37,26,0.03)]";

function Dot() {
  return (
    <span
      aria-hidden
      className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rotate-45 border border-gold-500/70"
    />
  );
}

export default async function ConsultationsPage() {
  const year = await getCurrentYear();

  return (
    <>
      <SiteHeader />

      <main id="main" className="flex-1 bg-cream-100">
        {/* Profile + consultation summary */}
        <section id="profile" className="relative">
          <div className={`${shell} py-8 sm:py-12`}>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
              <div className={`${card} p-6 sm:p-9`}>
                <Link
                  href="/"
                  className="inline-flex min-h-8 items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ink-500 transition-colors hover:text-forest-950"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to BrahmKawach
                </Link>

                <p className="mt-7 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {consultingProfile.verified}
                </p>
                <h1 className="mt-2 font-display text-[clamp(2.7rem,5.4vw,4rem)] leading-[0.98] tracking-[-0.015em] text-forest-950">
                  Chandan Girdhar
                </h1>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-500">
                  {consultingProfile.roles.join(" · ")}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-forest-950 px-4 py-4 text-cream-50 sm:px-5">
                  <div className="flex items-center gap-3.5">
                    <Image
                      src={images.portrait}
                      alt=""
                      width={96}
                      height={96}
                      priority
                      className="h-12 w-12 shrink-0 rounded-full border border-gold-300/40 object-cover object-[50%_24%]"
                    />
                    <div>
                      <p className="text-[0.88rem] font-semibold leading-tight">
                        {consultingProfile.name}
                      </p>
                      <p className="mt-1 text-[0.68rem] text-cream-50/60">
                        {consultingProfile.duration} · Private 1:1 online
                        consultation
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-[1.7rem] leading-none tabular-nums text-gold-100">
                      {formatPrice(consultingProfile.price)}
                    </p>
                    <p className="mt-1 text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-cream-50/50">
                      {consultingProfile.gstNote}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.74rem] text-ink-500">
                  <span className="flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className="text-[0.62rem] tracking-[0.1em] text-gold-600"
                    >
                      ★★★★★
                    </span>
                    <span className="font-semibold text-forest-950">
                      {consultingProfile.rating}
                    </span>
                    <span>({consultingProfile.reviews} reviews)</span>
                  </span>
                  {consultingProfile.stats
                    .filter((stat) => stat.label !== "Consults")
                    .map((stat) => (
                      <span key={stat.label} className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="h-3 w-px bg-cream-300"
                        />
                        <span>
                          <span className="font-semibold text-forest-950">
                            {stat.value}
                          </span>{" "}
                          {stat.label}
                        </span>
                      </span>
                    ))}
                </div>

                <div className="mt-7 border-t border-cream-200 pt-6">
                  <h2 className="font-display text-[1.75rem] leading-tight text-forest-950">
                    About the consultation
                  </h2>
                  <div className="mt-4 grid gap-5 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-start">
                    <div className="overflow-hidden rounded-xl border border-cream-300 bg-cream-100">
                      <Image
                        src={images.portrait}
                        alt="Chandan Girdhar, astrologer, numerologist and Vastu consultant"
                        width={960}
                        height={1280}
                        sizes="(min-width: 640px) 9.5rem, 100vw"
                        className="aspect-[4/5] w-full object-cover object-[50%_24%]"
                      />
                    </div>
                    <div className="space-y-3 text-[0.86rem] leading-relaxed text-ink-700">
                      {consultingProfile.about.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-cream-200 pt-6">
                  <h2 className="font-display text-[1.75rem] leading-tight text-forest-950">
                    Booking your sitting
                  </h2>
                  <p className="mt-2 max-w-xl text-[0.84rem] leading-relaxed text-ink-500">
                    Private, one-to-one consultation, held online for{" "}
                    {consultingProfile.duration}. Consultations are available in{" "}
                    {consultingProfile.languages.join(", ")}.
                  </p>

                  <div className="mt-5 overflow-hidden rounded-xl border border-cream-300 bg-cream-50">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-300 px-4 py-3">
                      <p className="text-[0.74rem] font-semibold text-forest-950">
                        UPI, Cards, NetBanking
                      </p>
                      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-gold-600">
                        Razorpay
                      </p>
                    </div>
                    <p className="px-4 py-3 text-[0.76rem] leading-relaxed text-ink-500">
                      Sessions are confirmed after payment — secure checkout on
                      Razorpay.
                    </p>
                  </div>

                  <a
                    href={payments.consultation}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book a private ${consultingProfile.duration} consultation for ${formatPrice(consultingProfile.price)} on Razorpay`}
                    className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-forest-950 px-5 py-3.5 text-center text-[0.9rem] font-semibold text-cream-50 transition-colors hover:bg-forest-800"
                  >
                    Book a private consultation ·{" "}
                    {formatPrice(consultingProfile.price)}
                    <ArrowUpRight className="h-4 w-4 text-gold-200" />
                  </a>
                  <p className="mt-3 text-center text-[0.68rem] text-ink-500">
                    {consultingProfile.duration} · Online ·{" "}
                    {consultingProfile.gstNote}
                  </p>
                </div>
              </div>

              <aside className="lg:sticky lg:top-24">
                <div className={`${card} p-6`}>
                  <h2 className="font-display text-[1.65rem] leading-none text-forest-950">
                    Consultation summary
                  </h2>

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-forest-950">
                        Private consultation
                      </p>
                      <p className="mt-1 text-[0.72rem] text-ink-500">
                        {consultingProfile.duration} · Online · 1:1
                      </p>
                    </div>
                    <p className="text-[0.84rem] font-semibold tabular-nums text-forest-950">
                      {formatPrice(consultingProfile.price)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-cream-300 pt-4">
                    <p className="font-display text-[1.6rem] leading-none text-forest-950">
                      Total
                    </p>
                    <div className="text-right">
                      <p className="font-display text-[1.6rem] leading-none tabular-nums text-forest-950">
                        {formatPrice(consultingProfile.price)}
                      </p>
                      <p className="mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                        {consultingProfile.gstNote}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-cream-300 pt-4">
                    <h3 className="text-[0.82rem] font-semibold text-forest-950">
                      After payment
                    </h3>
                    <p className="mt-1.5 text-[0.76rem] leading-relaxed text-ink-500">
                      Sessions are confirmed after payment — secure checkout on
                      Razorpay.
                    </p>
                    <a
                      href={askHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-forest-950 underline decoration-gold-500/60 underline-offset-2 transition-colors hover:decoration-gold-500"
                    >
                      <WhatsApp className="h-3.5 w-3.5 text-gold-600" />
                      Ask on WhatsApp
                    </a>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-[0.82rem] font-semibold text-forest-950">
                      What this covers
                    </h3>
                    <p className="mt-1.5 text-[0.76rem] leading-relaxed text-ink-500">
                      {consultingProfile.tagline}
                    </p>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-[0.82rem] font-semibold text-forest-950">
                      Languages
                    </h3>
                    <p className="mt-1.5 text-[0.76rem] leading-relaxed text-ink-500">
                      {consultingProfile.languages.join(" · ")}
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <Services />

        {/* The consultation */}
        <section id="consultation" className="relative">
          <div className={`${shell} py-14 sm:py-16`}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-600">
                The consultation
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4vw,3rem)] leading-[1.02] tracking-[-0.01em] text-forest-950">
                A reading of the whole situation, not one corner of it.
              </h2>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-500">
                Astrology, numerology, Vastu and energy work are read together,
                so the guidance can meet the life you are actually living.
              </p>
            </div>

            <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
              <article className={`${card} p-6 sm:p-9`}>
                <section
                  aria-labelledby="about-heading"
                  className="first:mt-0"
                >
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
                    About
                  </p>
                  <h3
                    id="about-heading"
                    className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.15rem)] leading-[1.05] text-forest-950"
                  >
                    Guidance that begins with your situation.
                  </h3>
                  <div className="mt-4 space-y-3 text-[0.86rem] leading-relaxed text-ink-700">
                    {consultingProfile.about.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p>
                      His work has been recognised at the Iconic Peace Award
                      Council and on the Astro Mahesh Conclave stage, with
                      studio visits from celebrity guests.
                    </p>
                  </div>
                </section>

                <section
                  aria-labelledby="recognition-heading"
                  className="mt-9 border-t border-cream-200 pt-8"
                >
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Recognition &amp; events
                  </p>
                  <h3
                    id="recognition-heading"
                    className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.15rem)] leading-[1.05] text-forest-950"
                  >
                    The work, in the room.
                  </h3>
                  <p className="mt-3 max-w-2xl text-[0.86rem] leading-relaxed text-ink-700">
                    Awards, stages and studio visits — a few moments from the
                    practice, with the people who have shared the room.
                  </p>
                  <div className="mt-5">
                    <RecognitionGrid dense />
                  </div>
                </section>

                <section
                  aria-labelledby="numerology-heading"
                  className="mt-9 border-t border-cream-200 pt-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cream-300 text-gold-600">
                      <Hash className="h-4 w-4" />
                    </span>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
                      Speciality · Numbers
                    </p>
                  </div>
                  <h3
                    id="numerology-heading"
                    className="mt-3 font-display text-[clamp(1.75rem,2.8vw,2.15rem)] leading-[1.05] text-forest-950"
                  >
                    {consultingProfile.numerology.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[0.86rem] leading-relaxed text-ink-700">
                    {consultingProfile.numerology.intro}
                  </p>
                  <p className="mt-4 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-forest-950">
                    {consultingProfile.numerology.lead}
                  </p>
                  <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {consultingProfile.numerology.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[0.84rem] leading-relaxed text-ink-700"
                      >
                        <Dot />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 max-w-2xl border-l-2 border-gold-500/50 pl-4 text-[0.82rem] leading-relaxed text-ink-500">
                    {consultingProfile.numerology.note}
                  </p>
                </section>

                <section
                  aria-label="Astrology and Vastu"
                  className="mt-9 border-t border-cream-200 pt-8"
                >
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-cream-200 bg-cream-100 p-5">
                      <Sun className="h-5 w-5 text-gold-600" />
                      <h3 className="mt-3 font-display text-[1.55rem] leading-tight text-forest-950">
                        {consultingProfile.astrology.title}
                      </h3>
                      <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-500">
                        {consultingProfile.astrology.intro}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-cream-300 pt-4">
                        {consultingProfile.astrology.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[0.82rem] leading-relaxed text-ink-700"
                          >
                            <span
                              aria-hidden
                              className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rotate-45 border border-gold-500/70"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-cream-200 bg-cream-100 p-5">
                      <Compass className="h-5 w-5 text-gold-600" />
                      <h3 className="mt-3 font-display text-[1.55rem] leading-tight text-forest-950">
                        {consultingProfile.vastu.title}
                      </h3>
                      <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-500">
                        {consultingProfile.vastu.intro}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-cream-300 pt-4">
                        {consultingProfile.vastu.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[0.82rem] leading-relaxed text-ink-700"
                          >
                            <span
                              aria-hidden
                              className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rotate-45 border border-gold-500/70"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

                <section
                  aria-labelledby="spiritual-heading"
                  className="mt-9 border-t border-cream-200 pt-8"
                >
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Energy &amp; spiritual care
                  </p>
                  <h3
                    id="spiritual-heading"
                    className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.15rem)] leading-[1.05] text-forest-950"
                  >
                    The quieter work.
                  </h3>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {consultingProfile.spiritual.map((item, index) => (
                      <article
                        key={item.title}
                        className={`rounded-xl border border-cream-200 bg-cream-100 p-5 ${
                          index === consultingProfile.spiritual.length - 1
                            ? "sm:col-span-2"
                            : ""
                        }`}
                      >
                        <span className="text-[0.58rem] font-semibold tabular-nums tracking-[0.16em] text-gold-600">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h4 className="mt-2 font-display text-[1.35rem] leading-tight text-forest-950">
                          {item.title}
                        </h4>
                        <div className="mt-2 space-y-2">
                          {item.paragraphs.map((paragraph) => (
                            <p
                              key={paragraph}
                              className="text-[0.8rem] leading-relaxed text-ink-500"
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
                  className="mt-9 border-t border-cream-200 pt-8"
                >
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Why consult
                  </p>
                  <h3
                    id="why-heading"
                    className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.15rem)] leading-[1.05] text-forest-950"
                  >
                    Why consult with Chandan Girdhar?
                  </h3>
                  <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {consultingProfile.why.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[0.84rem] leading-relaxed text-ink-700"
                      >
                        <Dot />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                <section
                  aria-labelledby="languages-heading"
                  className="mt-9 border-t border-cream-200 pt-8"
                >
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Languages
                  </p>
                  <h3
                    id="languages-heading"
                    className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.15rem)] leading-[1.05] text-forest-950"
                  >
                    Consultations available in
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {consultingProfile.languages.map((language) => (
                      <li
                        key={language}
                        className="rounded-full border border-cream-300 bg-cream-100 px-3.5 py-1.5 text-[0.74rem] font-semibold text-forest-950"
                      >
                        {language}
                      </li>
                    ))}
                  </ul>
                </section>

                <section
                  aria-labelledby="approach-heading"
                  className="mt-9 border-t border-cream-200 pt-8"
                >
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
                    A personal approach
                  </p>
                  <h3
                    id="approach-heading"
                    className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.15rem)] leading-[1.05] text-forest-950"
                  >
                    Every person, every name and every number is different.
                  </h3>
                  <div className="mt-4 space-y-3 text-[0.86rem] leading-relaxed text-ink-700">
                    {consultingProfile.approach.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-6 flex items-start gap-4 rounded-xl border border-cream-200 bg-cream-100 p-5">
                    <Image
                      src={images.mark}
                      alt=""
                      width={320}
                      height={210}
                      className="hidden h-11 w-auto shrink-0 object-contain sm:block"
                    />
                    <div>
                      <p className="font-display text-xl leading-none text-forest-950">
                        {consultingProfile.signature.name}
                      </p>
                      <p className="mt-2 text-[0.6rem] font-semibold uppercase leading-relaxed tracking-[0.12em] text-gold-600">
                        {consultingProfile.signature.line}
                      </p>
                      <p className="mt-2 text-[0.78rem] leading-relaxed text-ink-500">
                        {consultingProfile.signature.note}
                      </p>
                    </div>
                  </div>
                </section>
              </article>

              <aside className="space-y-5 lg:sticky lg:top-24">
                <div className={`${card} p-6`}>
                  <h2 className="font-display text-[1.55rem] leading-none text-forest-950">
                    Specialties
                  </h2>
                  <ul className="mt-4 divide-y divide-cream-200">
                    {consultingProfile.specialties.map((specialty, index) => {
                      const Icon = specialtyIcons[index] ?? Sparkle;

                      return (
                        <li
                          key={specialty.title}
                          className="flex gap-3 py-3.5 first:pt-0 last:pb-0"
                        >
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-cream-300 text-gold-600">
                            <Icon className="h-4 w-4" />
                          </span>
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

                <div className={`${card} p-6 text-center`}>
                  <Image
                    src={images.logo}
                    alt="Satva Vastu Studio"
                    width={1881}
                    height={836}
                    className="mx-auto h-12 w-auto"
                  />
                  <p className="mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
                    {contact.studio} · {contact.location}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.72rem] font-semibold text-forest-950">
                    <a
                      href={studioHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-gold-500/60 underline-offset-4 transition-colors hover:decoration-gold-500"
                    >
                      WhatsApp
                    </a>
                    <Link
                      href="/#shop"
                      className="inline-flex items-center gap-1 underline decoration-gold-500/60 underline-offset-4 transition-colors hover:decoration-gold-500"
                    >
                      Explore the bracelets
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="bg-cream-50 py-14 sm:py-16">
          <div className={shell}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-600">
                Client testimonials
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.04] tracking-[-0.01em] text-forest-950">
                Real feedback from people who consulted with Chandan Girdhar.
              </h2>
              <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-500">
                {consultingProfile.rating} rating · {consultingProfile.reviews}{" "}
                reviews · {consultingProfile.consultationCount} consultations
              </p>
            </div>

            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {consultingProfile.testimonials.map((testimonial) => (
                <li
                  key={testimonial.name}
                  className={`${card} flex h-full flex-col p-5`}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest-950 font-display text-lg text-gold-100">
                      {testimonial.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.86rem] font-semibold text-forest-950">
                        {testimonial.name}
                      </p>
                      <p className="mt-0.5 text-[0.68rem] text-ink-500">
                        {testimonial.meta}
                      </p>
                    </div>
                    <span
                      aria-hidden
                      className="ml-auto text-[0.62rem] tracking-[0.08em] text-gold-600"
                    >
                      ★★★★★
                    </span>
                  </div>
                  <blockquote className="mt-4 flex-1">
                    <p className="text-[0.86rem] leading-relaxed text-ink-700">
                      “{testimonial.quote}”
                    </p>
                  </blockquote>
                  <p className="mt-4 border-t border-cream-200 pt-3 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                    Consulted Chandan Girdhar
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 text-center">
              <p className="text-[0.78rem] text-ink-500">
                Private, one-to-one consultations in{" "}
                {consultingProfile.languages.join(", ")}.
              </p>
              <a
                href={payments.consultation}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-forest-950 px-6 py-3 text-[0.86rem] font-semibold text-cream-50 transition-colors hover:bg-forest-800"
              >
                Book a private consultation ·{" "}
                {formatPrice(consultingProfile.price)}
                <ArrowUpRight className="h-4 w-4 text-gold-200" />
              </a>
            </div>
          </div>
        </section>

        {/* Before you book */}
        <section aria-labelledby="before-heading" className="py-12 sm:py-14">
          <div className={shell}>
            <div className={`${card} px-6 py-8 sm:px-9`}>
              <h2
                id="before-heading"
                className="font-display text-[1.8rem] leading-tight text-forest-950"
              >
                Before you book
              </h2>
              <div className="mt-5 space-y-3 text-[0.8rem] leading-relaxed text-ink-500">
                <p>
                  <strong className="font-semibold text-forest-950">
                    Consultation and fee.
                  </strong>{" "}
                  A private {consultingProfile.duration} online consultation,
                  starting at {formatPrice(consultingProfile.price)} including
                  GST. Sessions are confirmed after payment — secure checkout
                  on{" "}
                  <a
                    href={payments.consultation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-forest-950 underline decoration-gold-500/60 underline-offset-2 transition-colors hover:decoration-gold-500"
                  >
                    Razorpay
                  </a>
                  .
                </p>
                <p>
                  <strong className="font-semibold text-forest-950">
                    What&apos;s covered.
                  </strong>{" "}
                  Astrology, advanced numerology, Vastu, aura reading and
                  spiritual guidance.
                </p>
                <p>
                  <strong className="font-semibold text-forest-950">
                    Languages.
                  </strong>{" "}
                  Consultations available in{" "}
                  {consultingProfile.languages.join(", ")}.
                </p>
                <p>
                  <strong className="font-semibold text-forest-950">
                    Not sure which session.
                  </strong>{" "}
                  Tell Chandan what you are carrying. He will point you to the
                  session that fits, without a sales script.{" "}
                  <a
                    href={askHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-forest-950 underline decoration-gold-500/60 underline-offset-2 transition-colors hover:decoration-gold-500"
                  >
                    Ask on WhatsApp
                  </a>
                  .
                </p>
                <p>
                  <strong className="font-semibold text-forest-950">
                    International.
                  </strong>{" "}
                  Consultations available internationally.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-cream-200 pt-4 text-[0.72rem] text-ink-500">
                <Link
                  href="/"
                  className="underline decoration-gold-500/50 underline-offset-4 transition-colors hover:text-forest-950"
                >
                  BrahmKawach
                </Link>
                <Link
                  href="/#shop"
                  className="underline decoration-gold-500/50 underline-offset-4 transition-colors hover:text-forest-950"
                >
                  Bracelets
                </Link>
                <a
                  href={studioHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-gold-500/50 underline-offset-4 transition-colors hover:text-forest-950"
                >
                  Contact
                </a>
                <span className="sm:ml-auto">
                  {contact.studio} · {contact.location}
                </span>
              </div>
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
