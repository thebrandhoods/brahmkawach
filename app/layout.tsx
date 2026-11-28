import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Manrope } from "next/font/google";
import { ScrollProgress } from "@/components/scroll-progress";
import { images } from "@/lib/content";
import { SmoothScroll } from "@/components/smooth-scroll";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://brahmkawach.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BrahmKawach — Natural Crystal Bracelets & Vedic Consultations",
  description:
    "Hand-selected natural crystal bracelets by Satva Vastu Studio, and private astrology, tarot, numerology and Vastu consultations with Chandan Girdhar across Delhi, Uttarakhand, Chandigarh, Noida and Ludhiana.",
  keywords: [
    "crystal bracelets",
    "BrahmKawach",
    "Chandan Girdhar",
    "astrology consultation",
    "vastu consultancy",
    "numerology",
    "tarot reading",
    "Satva Vastu Studio",
  ],
  authors: [{ name: "Chandan Girdhar" }],
  creator: "BrahmKawach by Satva Vastu Studio",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "BrahmKawach",
    title: "BrahmKawach — Wear the Power of Natural Crystals",
    description:
      "Hand-selected crystal bracelets and private Vedic consultations with Chandan Girdhar across Delhi, Uttarakhand, Chandigarh, Noida and Ludhiana.",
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
    title: "BrahmKawach — Wear the Power of Natural Crystals",
    description:
      "Hand-selected crystal bracelets and private Vedic consultations with Chandan Girdhar across Delhi, Uttarakhand, Chandigarh, Noida and Ludhiana.",
    images: [images.logo],
  },
  icons: {
    icon: images.logo,
    shortcut: images.logo,
    apple: images.logo,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#06170e",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${manrope.variable} ${cormorant.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream-100 text-ink-900">
        <SmoothScroll>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-cream-50 focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-forest-950 focus:shadow-lg"
          >
            Skip to content
          </a>
          <ScrollProgress />
          {children}
          <WhatsAppFab />
        </SmoothScroll>
      </body>
    </html>
  );
}
