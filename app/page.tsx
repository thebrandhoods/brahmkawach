import { BookingBar } from "@/components/booking-bar";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Marquee } from "@/components/marquee";
import { Hero } from "@/components/sections/hero";
import { Meet } from "@/components/sections/meet";
import { Collection } from "@/components/sections/collection";
import { ReelsRail } from "@/components/sections/reels";
import { ClosingCta } from "@/components/sections/closing-cta";
import { instagramUrl, services } from "@/lib/content";
import { getCurrentYear } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://brahmkawach.com/#studio",
  name: "BrahmKawach",
  alternateName: "BrahmKawach by Satva Vastu Studio",
  url: "https://brahmkawach.com",
  description:
    "Natural crystal bracelets and private astrology, numerology and Vastu consultations with Chandan Girdhar across Delhi, Uttarakhand, Chandigarh, Noida and Ludhiana.",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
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
      <div id="top" />
      <BookingBar />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Collection />
        <Hero />
        <Marquee />
        <Meet />
        <ReelsRail />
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
