import { contact, whatsappMessageHref } from "@/lib/content";

export const consultingProfile = {
  name: "Chandan Girdhar",
  roles: [
    "Astrologer",
    "Numerologist",
    "Vastu Consultant",
    "Spiritual Guide",
    "Aura & Energy Healer",
  ],
  tagline:
    "Personalized guidance for life, relationships, career, business, numbers, energy and spiritual concerns.",
  verified: "Verified astrologer · Astrologer | Numerologist",
  rating: 4.9,
  reviews: 38,
  consultationCount: 220,
  price: 11000,
  duration: "15 min",
  gstNote: "Excl. GST",
  languages: ["Hindi", "English", "Punjabi", "Spanish", "Japanese"],
  specialties: [
    {
      title: "Advanced Numerology",
      note: "Date of birth, name, mobile, vehicle, house and business number guidance.",
    },
    {
      title: "Astrology",
      note: "Birth-chart guidance for career, business, marriage, family and life decisions.",
    },
    {
      title: "Vastu Consultation",
      note: "Vastu for homes, offices, shops and businesses.",
    },
    {
      title: "Black Magic & Negative Energy",
      note: "Spiritual consultation for negative energy and protective practices.",
    },
    {
      title: "Aura Scanning & Energy Healing",
      note: "Aura reading and energy healing for balance and wellbeing.",
    },
    {
      title: "Spiritual Remedies",
      note: "Personalized spiritual remedies and protection.",
    },
  ],
  stats: [
    { value: "10+", label: "Years" },
    { value: "220+", label: "Consults" },
    { value: "5", label: "Languages" },
  ],
  about: [
    "I am Chandan Girdhar, a professional Astrologer, Numerologist, Vastu Consultant and Spiritual Guide offering personalized consultations based on Astrology, Numerology, Vastu, Aura & Energy Reading and Spiritual Practices.",
    "My approach is to understand each individual's concerns and provide personalized guidance and suitable remedies according to their situation.",
  ],
  numerology: {
    title: "Advanced numerology consultation",
    intro:
      "Numerology can be used to study the influence and patterns associated with important numbers connected with your personal and professional life.",
    lead: "My numerology consultations include:",
    items: [
      "Date of Birth Analysis",
      "Name Numerology",
      "Name Correction & Name Suggestions",
      "Mobile Number Analysis & Suitable Mobile Number Suggestions",
      "House / Home Number Analysis",
      "Business Number Analysis",
      "Business Name & Brand Name Suggestions",
      "Company Name Numerology",
      "Vehicle / Car Number Analysis",
      "Car & Vehicle Number Suggestions",
      "Lucky Number Guidance",
      "Signature Analysis & Signature Suggestions",
      "Personal Number Compatibility",
      "Business Partner Number Compatibility",
      "Important Date Selection",
      "Numerological Compatibility",
      "Personal & Professional Number Analysis",
      "Favourable Numbers for Different Areas of Life",
    ],
    note: "Whether you want to select a mobile number, vehicle number, house number, business name, brand name or personal name, I provide personalized numerology-based guidance according to your birth details and individual requirements.",
  },
  astrology: {
    title: "Astrology",
    intro: "Personalized birth-chart based guidance for:",
    items: [
      "Career & Profession",
      "Business & Finances",
      "Marriage & Relationships",
      "Family Matters",
      "Important Life Decisions",
      "Personal Growth",
      "Life Patterns & Planetary Influences",
      "Personalized Astrological Remedies",
    ],
  },
  vastu: {
    title: "Vastu consultation",
    intro: "Vastu guidance for:",
    items: [
      "Homes & Apartments",
      "Offices",
      "Shops & Commercial Spaces",
      "Businesses",
      "Entrance & Direction Guidance",
      "Space Energy & Balance",
      "Vastu-based Remedies",
    ],
  },
  spiritual: [
    {
      title: "Black magic & negative energy",
      paragraphs: [
        "Specialized spiritual consultation for individuals who feel they may be experiencing black magic, negative energy, spiritual disturbances or unexplained difficulties.",
        "The consultation focuses on understanding the concern and suggesting appropriate spiritual guidance and protective practices.",
      ],
    },
    {
      title: "Black magic removal & spiritual protection",
      paragraphs: [
        "Spiritual guidance and remedial practices for concerns related to perceived black magic or negative spiritual influences, with an emphasis on protection, positivity and restoring a sense of balance.",
      ],
    },
    {
      title: "Aura scanning & energy reading",
      paragraphs: [
        "Aura and energy-based consultation to explore perceived energetic patterns, areas of imbalance and aspects that may require greater attention.",
      ],
    },
    {
      title: "Energy & spiritual healing",
      paragraphs: [
        "Spiritual and energy-based practices intended to support positivity, inner balance, emotional peace and personal wellbeing.",
      ],
    },
    {
      title: "Spiritual remedies",
      paragraphs: [
        "Personalized spiritual remedies and practices based on the individual's concerns, consultation and spiritual requirements.",
      ],
    },
  ],
  why: [
    "Personalized one-to-one consultation",
    "Astrology + Numerology + Vastu + Energy perspectives",
    "Advanced Numerology for personal and professional numbers",
    "Mobile, vehicle, house and business number guidance",
    "Name and business/brand name suggestions",
    "Personalized spiritual guidance and remedies",
    "Consultations available internationally",
  ],
  approach: [
    "Every person, every name and every number is different.",
    "My approach is to understand your individual situation and use the most relevant spiritual discipline — whether Astrology, Numerology, Vastu, Aura & Energy Reading or Spiritual Guidance — to provide a personalized consultation.",
    "Whether your concern is related to career, business, relationships, marriage, family, finances, names, numbers, mobile numbers, vehicle numbers, house numbers, negative energy, black magic concerns, aura or spiritual growth, you can book a personalized consultation with me.",
  ],
  signature: {
    name: "Chandan Girdhar",
    line: "Astrology • Numerology • Vastu • Spiritual Guidance • Aura & Energy Healing",
    note: "Personalized Guidance. Individual Analysis. Spiritual Perspective.",
  },
  testimonials: [
    {
      initials: "NS",
      name: "Neha Sharma",
      meta: "2d · WhatsApp",
      quote:
        "The consultation was calm, clear, and very practical. Chandan ji listened carefully and explained my chart in a way I could understand. The remedies felt relevant to my situation, and I left with much more clarity about my next steps. — with Chandan Girdhar.",
    },
    {
      initials: "RM",
      name: "Rohit Malhotra",
      meta: "5d · Instagram",
      quote:
        "I consulted for career and business guidance. The session was professional and focused. He connected the astrological pointers with real decisions I was facing, and the Vastu suggestions for my office were especially helpful. — with Chandan Girdhar.",
    },
    {
      initials: "AV",
      name: "Anjali Verma",
      meta: "1w · Google",
      quote:
        "A thoughtful and respectful consultation. I appreciated that he first understood my concerns before suggesting any remedies. The numerology and spiritual guidance together gave me a balanced perspective. Highly recommend. — with Chandan Girdhar.",
    },
  ],
} as const;

export const bookHref = whatsappMessageHref(
  "Hi Chandan, I would like to book a 15-minute consultation (₹11,000, excl. GST). Please share the next available slot.",
);

export const askHref = whatsappMessageHref(
  "Hi Chandan, I have a question before booking a consultation.",
);

export const studioHref = contact.whatsappHref;
