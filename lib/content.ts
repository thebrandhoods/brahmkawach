export type ServiceIcon =
  | "astrology"
  | "tarot"
  | "vastu"
  | "numerology"
  | "mobile"
  | "relationship";

export type Service = {
  slug: string;
  title: string;
  description: string;
  price: number;
  compareAt?: number;
  featured?: boolean;
  tag?: string;
  icon: ServiceIcon;
  image: string;
  imageAlt: string;
};

export type Crystal = {
  slug: string;
  name: string;
  property: string;
  description: string;
  tone: "amethyst" | "rose" | "tiger" | "citrine" | "labradorite";
};

export type Reel = {
  href: string;
  video: string;
  poster: string;
  title: string;
  topic: string;
};

export const images = {
  hero: "/images/hero-bracelet.jpg",
  portrait: "/images/chandan-girdhar.jpg",
} as const;

export const instagramUrl = "https://www.instagram.com/chandangirdharbb";
export const facebookUrl = "https://www.facebook.com/Satvastustudio53";
export const youtubeUrl = "https://www.youtube.com/@Satvavastustudio";

// Replace these with the studio's real details before launch.
export const contact = {
  studio: "Satya Vastu Studio",
  location: "New Delhi, India",
  phone: "+91 91155 39539",
  phoneHref: "tel:+919115539539",
  whatsapp: "+91 91155 39539",
  whatsappHref: "https://wa.me/919115539539",
  phoneAlt: "+91 75340 00008",
  phoneAltHref: "tel:+91753400008",
} as const;

export const whatsappMessageHref = (message: string) =>
  `${contact.whatsappHref}?text=${encodeURIComponent(message)}`;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Crystals", href: "#shop" },
  { label: "Consultations", href: "#consultations" },
  { label: "Reels", href: "#reels" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const services: Service[] = [
  {
    slug: "astrology",
    title: "Full Astrology Consultancy",
    description:
      "A full reading of your birth chart — the patterns behind career, health, money and the people you keep close.",
    price: 1100,
    compareAt: 2100,
    featured: true,
    tag: "Most booked",
    icon: "astrology",
    image: "/images/services/astrology.jpg",
    imageAlt: "Golden zodiac wheel engraved on a dark surface",
  },
  {
    slug: "tarot",
    title: "Tarot, One Question",
    description:
      "One question, one clear reading. Bring the decision you keep circling.",
    price: 500,
    compareAt: 600,
    icon: "tarot",
    image: "/images/services/tarot.jpg",
    imageAlt: "Tarot cards lit by warm candlelight",
  },
  {
    slug: "vastu",
    title: "Vastu Consultancy",
    description:
      "A room-by-room review of your home or workspace, with corrections you can actually make.",
    price: 5100,
    icon: "vastu",
    image: "/images/services/vastu.jpg",
    imageAlt: "Antique brass compass resting on a wooden surface",
  },
  {
    slug: "numerology",
    title: "Full Numerology Consultancy",
    description:
      "Your birth date and name read as a map of natural strengths, timing and repeated lessons.",
    price: 1100,
    compareAt: 2100,
    icon: "numerology",
    image: "/images/services/numerology.jpg",
    imageAlt: "Numbers arranged in a golden numerology chart",
  },
  {
    slug: "mobile-numerology",
    title: "Mobile Numerology",
    description:
      "A focused reading of the number you use every day, and the energy it invites.",
    price: 500,
    compareAt: 2100,
    icon: "mobile",
    image: "/images/services/mobile-numerology.jpg",
    imageAlt: "Glowing numbers on a mobile phone screen",
  },
  {
    slug: "relationship",
    title: "Relationship Upay",
    description:
      "A private session on a bond that matters, with remedies for the patterns you repeat.",
    price: 1100,
    compareAt: 2100,
    icon: "relationship",
    image: "/images/services/relationship.jpg",
    imageAlt: "Silhouette of a couple at sunset",
  },
];

export const consultations = services.map((service) => ({
  label: service.title,
  href: `#service-${service.slug}`,
}));

export const crystals: Crystal[] = [
  {
    slug: "amethyst",
    name: "Amethyst",
    property: "Calm & clarity",
    description:
      "A quiet stone for the overstimulated mind. Traditionally worn to steady the nerves, protect sleep and make room for intuition.",
    tone: "amethyst",
  },
  {
    slug: "rose-quartz",
    name: "Rose Quartz",
    property: "Love & harmony",
    description:
      "The stone of the open heart. Worn to soften resentment, invite affection and make self-kindness a daily habit.",
    tone: "rose",
  },
  {
    slug: "tigers-eye",
    name: "Tiger's Eye",
    property: "Courage & focus",
    description:
      "A grounding stone for decisions. Traditionally carried to settle scattered energy and hold your attention on the next right step.",
    tone: "tiger",
  },
  {
    slug: "citrine",
    name: "Citrine",
    property: "Abundance",
    description:
      "Warm as late sunlight. Worn to lift low moods, encourage generosity and keep you receptive to opportunity.",
    tone: "citrine",
  },
  {
    slug: "labradorite",
    name: "Labradorite",
    property: "Intuition",
    description:
      "A stone for thresholds. Traditionally used to sharpen instinct, protect your energy and make change feel less like loss.",
    tone: "labradorite",
  },
];

export const reels: Reel[] = [
  {
    href: "https://www.instagram.com/reel/DgDpE_NTPV4/",
    video: "/videos/reels/studio-diary.mp4",
    poster: "/images/reels/studio-diary.jpg",
    title: "A day inside the studio",
    topic: "Studio diary",
  },
  {
    href: "https://www.instagram.com/reel/DgNSMFGPjei/",
    video: "/videos/reels/vastu-building.mp4",
    poster: "/images/reels/vastu-building.jpg",
    title: "Built to Vastu, ready to lease",
    topic: "Vastu",
  },
  {
    href: "https://www.instagram.com/reel/DgLFRcOR4iB/",
    video: "/videos/reels/restaurant-revival.mp4",
    poster: "/images/reels/restaurant-revival.jpg",
    title: "One year closed. Then Vastu.",
    topic: "Case study",
  },
  {
    href: "https://www.instagram.com/reel/Df5E75Os11M/",
    video: "/videos/reels/bracelet-fitting.mp4",
    poster: "/images/reels/bracelet-fitting.jpg",
    title: "Finding the right stone",
    topic: "Crystals",
  },
];

export const promises = [
  {
    title: "One holistic view",
    description: "Crystals, astrology and Vastu read together, not apart.",
    icon: "lotus",
  },
  {
    title: "Guidance you can use",
    description: "A clear next step, not a page of predictions.",
    icon: "shield",
  },
  {
    title: "Natural, chosen by hand",
    description: "Imported crystal bracelets, selected one by one.",
    icon: "gem",
  },
  {
    title: "Private, always",
    description: "One-to-one sessions, held in confidence.",
    icon: "users",
  },
] as const;

export const heroPromises = [
  { title: "100% natural", note: "Crystal, not glass" },
  { title: "Imported", note: "Sourced with care" },
  { title: "Energetically curated", note: "Chosen by hand" },
  { title: "Gift-ready", note: "Packed with intent" },
] as const;

export const marqueeWords = [
  "Vedic consultations",
  "Chosen by hand",
  "New Delhi",
  "Private sessions",
  "Gift-ready",
  "Natural crystal",
] as const;

export const ritual = [
  {
    title: "Choose by intention",
    description:
      "Start with the state you want more of, not the stone that photographs best.",
  },
  {
    title: "Wear it daily",
    description:
      "Let the bracelet sit against the skin and become part of the ordinary day.",
  },
  {
    title: "Return to the practice",
    description:
      "A stone is a reminder. The ritual is the attention you bring back to it.",
  },
] as const;

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
