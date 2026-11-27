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
};

export type Bracelet = {
  slug: string;
  name: string;
  property: string;
  description: string;
  image: string;
  imageAlt: string;
  tag?: string;
};

export type Reel = {
  id: string;
  href: string;
  video: string;
  poster: string;
  title: string;
  topic: string;
};

export type RecognitionMoment = {
  label: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
};

export const images = {
  hero: "/images/bracelets/brahmkawach-package.jpeg",
  portrait: "/images/chandan-girdhar.jpeg",
  logo: "/images/satva-vastu-logo.png",
  mark: "/images/satva-vastu-mark.png",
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
  { label: "Bracelets", href: "#shop" },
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
  },
  {
    slug: "tarot",
    title: "Tarot, One Question",
    description:
      "One question, one clear reading. Bring the decision you keep circling.",
    price: 500,
    compareAt: 600,
    icon: "tarot",
  },
  {
    slug: "vastu",
    title: "Vastu Consultancy",
    description:
      "A room-by-room review of your home or workspace, with corrections you can actually make.",
    price: 5100,
    icon: "vastu",
  },
  {
    slug: "numerology",
    title: "Full Numerology Consultancy",
    description:
      "Your birth date and name read as a map of natural strengths, timing and repeated lessons.",
    price: 1100,
    compareAt: 2100,
    icon: "numerology",
  },
  {
    slug: "mobile-numerology",
    title: "Mobile Numerology",
    description:
      "A focused reading of the number you use every day, and the energy it invites.",
    price: 500,
    compareAt: 2100,
    icon: "mobile",
  },
  {
    slug: "relationship",
    title: "Relationship Upay",
    description:
      "A private session on a bond that matters, with remedies for the patterns you repeat.",
    price: 1100,
    compareAt: 2100,
    icon: "relationship",
  },
];

export const consultations = services.map((service) => ({
  label: service.title,
  href: `#service-${service.slug}`,
}));

export const bracelets: Bracelet[] = [
  {
    slug: "tigers-eye",
    name: "Natural Tiger's Eye",
    property: "A stone of courage & power",
    description:
      "A grounding stone for decisions. Traditionally worn to settle scattered energy and keep your attention on the next right step.",
    image: "/images/bracelets/tigers-eye.jpeg",
    imageAlt:
      "Natural Tiger's Eye bracelet on a wooden table with polished tiger's eye stones",
    tag: "Studio favourite",
  },
  {
    slug: "pyrite",
    name: "Natural Pyrite",
    property: "A stone of wealth, willpower & protection",
    description:
      "A bright, grounding stone traditionally associated with confidence, steady effort and material clarity.",
    image: "/images/bracelets/pyrite.jpeg",
    imageAlt:
      "Natural Pyrite bracelet on a brass tray with raw pyrite clusters",
    tag: "Most asked",
  },
  {
    slug: "amethyst",
    name: "Amethyst",
    property: "A stone of calm & clarity",
    description:
      "A quiet stone for the overstimulated mind. Traditionally worn to steady the nerves, protect sleep and make room for intuition.",
    image: "/images/bracelets/amethyst.jpeg",
    imageAlt: "Amethyst bracelet on a pale surface with amethyst crystals",
  },
  {
    slug: "rose-quartz",
    name: "Rose Quartz",
    property: "A stone of love & healing",
    description:
      "The stone of the open heart. Worn to soften resentment, invite affection and make self-kindness a daily habit.",
    image: "/images/bracelets/rose-quartz.jpeg",
    imageAlt: "Rose Quartz bracelet on a pale surface with rose quartz stones",
  },
  {
    slug: "green-aventurine",
    name: "Green Aventurine",
    property: "A stone of luck & opportunity",
    description:
      "A hopeful green stone, traditionally carried for opportunity, easy growth and a lighter frame of mind.",
    image: "/images/bracelets/aventurine.jpeg",
    imageAlt:
      "Green Aventurine bracelet on a linen cloth with green aventurine stones",
  },
  {
    slug: "black-tourmaline",
    name: "Black Tourmaline",
    property: "A stone of protection & grounding",
    description:
      "A protective stone for busy rooms and busy minds. Traditionally worn to settle energy and keep boundaries clear.",
    image: "/images/bracelets/black-tourmaline.jpeg",
    imageAlt:
      "Black Tourmaline bracelet on a linen cloth with raw black tourmaline",
  },
  {
    slug: "seven-chakras",
    name: "7 Chakras",
    property: "A bracelet for balance & alignment",
    description:
      "Seven stones, one bracelet. A balanced sequence of colours traditionally worn to keep the whole system in view.",
    image: "/images/bracelets/seven-chakras.jpeg",
    imageAlt:
      "Seven chakra bracelet with multicoloured stones on a brass tray",
  },
  {
    slug: "money-magnet",
    name: "Money Magnet",
    property: "A bracelet for wealth & prosperity",
    description:
      "A warm, confident combination traditionally worn for prosperity, willpower and the discipline that follows intention.",
    image: "/images/bracelets/money-magnet.jpeg",
    imageAlt:
      "Money Magnet bracelet with tiger's eye and green stones on a brass tray",
  },
];

export const reels: Reel[] = [
  {
    id: "DgDpE_NTPV4",
    href: "https://www.instagram.com/share/DUfWdyvdC",
    video: "/videos/reels/studio-diary.mp4",
    poster: "/images/reels/studio-diary.jpg",
    title: "Inside the BrahmKawach studio",
    topic: "Studio diary",
  },
  {
    id: "DgNSMFGPjei",
    href: "https://www.instagram.com/share/GG1BfQ8HT",
    video: "/videos/reels/vastu-building.mp4",
    poster: "/images/reels/vastu-building.jpg",
    title: "Built to Vastu, ready to lease",
    topic: "Commercial Vastu",
  },
  {
    id: "DgLFRcOR4iB",
    href: "https://www.instagram.com/share/FVuhw_6gr",
    video: "/videos/reels/restaurant-revival.mp4",
    poster: "/images/reels/restaurant-revival.jpg",
    title: "From closed business to a new beginning",
    topic: "Case study",
  },
  {
    id: "Df5E75Os11M",
    href: "https://www.instagram.com/share/G4cAfbh9n",
    video: "/videos/reels/bracelet-fitting.mp4",
    poster: "/images/reels/bracelet-fitting.jpg",
    title: "Finding the right stone",
    topic: "Bracelets",
  },
];

export const recognition: RecognitionMoment[] = [
  {
    label: "Award",
    title: "Iconic Peace Award Council",
    caption: "Iconic Honorary Doctorate Award · 2025–26",
    image: "/images/recognition/iconic-peace-award.jpeg",
    imageAlt:
      "Chandan Girdhar holding the Iconic Peace Award Council trophy and honorary doctorate certificate",
  },
  {
    label: "Event",
    title: "Astro Mahesh Conclave",
    caption: "Times Internet · Season 1",
    image: "/images/recognition/astro-mahesh-conclave.jpeg",
    imageAlt:
      "Chandan Girdhar at the Times Internet presents Astro Mahesh Conclave backdrop",
  },
  {
    label: "Recognition",
    title: "Astro Mahesh honour",
    caption: "Honoured on stage at the conclave",
    image: "/images/recognition/astro-mahesh-award.jpeg",
    imageAlt: "Chandan Girdhar receiving the Astro Mahesh award on stage",
  },
  {
    label: "Celebrity",
    title: "With a celebrity guest",
    caption: "At the BrahmKawach studio",
    image: "/images/recognition/owner-with-celebrity.jpeg",
    imageAlt:
      "Chandan Girdhar with a celebrity guest holding BrahmKawach gift pouches",
  },
];

export const promises = [
  {
    title: "One holistic view",
    description: "Bracelets, astrology and Vastu read together, not apart.",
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
