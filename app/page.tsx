import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Marquee } from "@/components/marquee";
import { Hero } from "@/components/sections/hero";
import { Meet } from "@/components/sections/meet";
import { Services } from "@/components/sections/services";
import { Collection } from "@/components/sections/collection";
import { ReelsRail } from "@/components/sections/reels";
import { Promises } from "@/components/sections/promises";
import { ClosingCta } from "@/components/sections/closing-cta";
import { contact, instagramUrl, services } from "@/lib/content";
import { getCurrentYear } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://brahmkawach.com/#studio",
  name: "BrahmKawach",
  alternateName: "BrahmKawach by Satya Vastu Studio",
  url: "https://brahmkawach.com",
  description:
    "Natural crystal bracelets and private astrology, numerology and Vastu consultations with Chandan Girdhar in New Delhi.",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: contact.location.replace(", India", ""),
    addressCountry: "IN",
  },
  founder: {
    "@type": "Person",
    name: "Chandan Girdhar",
    jobTitle:
      "Astrologer, Numerologist, Vastu Consultant, Spiritual Guide and Energy Healer",
  },
  sameAs: [instagramUrl],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Consultations",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      priceCurrency: "INR",
      price: service.price,
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  },
};

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Marquee />
        <Meet />
        <Services />
        <Collection />
        <ReelsRail />
        <Promises />
        <ClosingCta />
      </main>
      <SiteFooter year={year} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
