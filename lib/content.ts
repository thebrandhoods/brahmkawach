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
  focal?: string;
  wide?: boolean;
};

export const images = {
  hero: "/images/bracelets/brahmkawach-package.jpeg",
  portrait: "/images/chandan-girdhar-portrait.jpeg",
  logo: "/images/satva-vastu-logo.png",
  mark: "/images/satva-vastu-mark.png",
} as const;

export const instagramUrl = "https://www.instagram.com/chandangirdharbb";
export const facebookUrl = "https://www.facebook.com/Satvastustudio53";
export const youtubeUrl = "https://www.youtube.com/@Satvavastustudio";

export const locations = [
  "Delhi",
  "Uttarakhand",
  "Chandigarh",
  "Noida",
  "Ludhiana",
] as const;

export const locationLabel = locations.join(" | ");

// Replace these with the studio's real details before launch.
export const contact = {
  studio: "Satva Vastu Studio",
  location: locationLabel,
  phone: "+91 75340 00008",
  phoneHref: "tel:+91753400008",
  whatsapp: "+91 75340 00008",
  whatsappHref: "https://wa.me/91753400008",
} as const;

export const whatsappMessageHref = (message: string) =>
  `${contact.whatsappHref}?text=${encodeURIComponent(message)}`;

// Payments: the single 15-minute sitting page, and the store page for the six sessions.
export const payments = {
  consultation: "https://pages.razorpay.com/Satvavastustudio",
  store: "https://pages.razorpay.com/stores/st_U4lpUoyTWVRXTH",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Bracelets", href: "#shop" },
  { label: "Consultations", href: "/consultations" },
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
  href: `/consultations#service-${service.slug}`,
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
  {
    slug: "clear-quartz",
    name: "Clear Quartz",
    property: "A stone of clarity, purity & divine connection",
    description:
      "The clearest of the quartz family. Traditionally worn to settle a busy mind and hold a single intention plainly.",
    image: "/images/bracelets/clear-quartz.jpeg",
    imageAlt: "Clear Quartz bracelet with transparent crystal beads on a pale surface",
  },
  {
    slug: "chakra-harmony",
    name: "Chakra Harmony",
    property: "A bracelet for balance & alignment",
    description:
      "A softer, evenly weighted chakra sequence — a gentle reminder to keep the whole system in view, not one stone.",
    image: "/images/bracelets/chakra-harmony.jpeg",
    imageAlt:
      "Chakra Harmony bracelet with a balanced sequence of coloured stone beads",
  },
  {
    slug: "mother-of-pearl",
    name: "Mother of Pearl",
    property: "A stone of calm, care & gentle strength",
    description:
      "A quiet, luminous shell bracelet traditionally worn for calm, protection and a softer relationship with change.",
    image: "/images/bracelets/mother-of-pearl.jpeg",
    imageAlt: "Mother of Pearl bracelet with iridescent pale shell beads",
  },
  {
    slug: "citrine",
    name: "Citrine",
    property: "A stone of abundance & joy",
    description:
      "Sun-coloured and warm. Traditionally carried for confidence, generosity and a lighter, more open mood.",
    image: "/images/bracelets/citrine.jpeg",
    imageAlt: "Citrine bracelet with golden yellow stone beads",
  },
  {
    slug: "howlite",
    name: "Howlite",
    property: "A stone of calm & awareness",
    description:
      "A pale, grounding stone traditionally worn to slow a racing mind and make room for patience.",
    image: "/images/bracelets/howlite.jpeg",
    imageAlt: "Howlite bracelet with white stone beads veined in grey",
  },
  {
    slug: "selenite",
    name: "Selenite",
    property: "A stone of clarity, purity & divine connection",
    description:
      "A bright, translucent stone traditionally kept close for clarity, clearing and a sense of quiet space.",
    image: "/images/bracelets/selenite.jpeg",
    imageAlt: "Selenite bracelet with translucent white beads on a pale surface",
  },
  {
    slug: "bloodstone",
    name: "African Bloodstone",
    property: "A stone of vitality, healing & protection",
    description:
      "A deep green stone flecked with red. Traditionally worn for stamina, recovery and steady resolve.",
    image: "/images/bracelets/bloodstone.jpeg",
    imageAlt: "African Bloodstone bracelet with dark green beads flecked with red",
  },
  {
    slug: "red-coral",
    name: "Red Coral",
    property: "A stone of vitality, protection & courage",
    description:
      "A warm red bracelet traditionally associated with energy, confidence and forward momentum.",
    image: "/images/bracelets/red-coral.jpeg",
    imageAlt: "Red Coral bracelet with deep red polished beads",
  },
  {
    slug: "golden-obsidian",
    name: "Golden Obsidian",
    property: "A stone of protection, clarity & manifestation",
    description:
      "A dark stone with a gold sheen. Traditionally worn to keep boundaries clear while holding an intention steady.",
    image: "/images/bracelets/golden-obsidian.jpeg",
    imageAlt: "Golden Obsidian bracelet with black beads and a gold shimmer",
  },
  {
    slug: "rhodonite",
    name: "Rhodonite",
    property: "A stone of compassion & balance",
    description:
      "A rose-pink stone with black veining, traditionally worn for emotional steadiness and kinder relationships.",
    image: "/images/bracelets/rhodonite.jpeg",
    imageAlt: "Rhodonite bracelet with pink beads veined in black",
  },
  {
    slug: "hakik-agate",
    name: "Hakik (Agate)",
    property: "A stone of strength, protection & grounding",
    description:
      "A classic grounding bead, traditionally worn for stability, protection and an even footing through the day.",
    image: "/images/bracelets/hakik-agate.jpeg",
    imageAlt: "Hakik agate bracelet with dark banded stone beads",
  },
  {
    slug: "turquoise",
    name: "Natural Turquoise",
    property: "A stone of protection & good fortune",
    description:
      "A bright blue-green stone traditionally carried for protection, luck and clear communication.",
    image: "/images/bracelets/turquoise.jpeg",
    imageAlt: "Natural Turquoise bracelet with blue-green stone beads",
  },
  {
    slug: "mookaite-jasper",
    name: "Mookaite Jasper",
    property: "A stone of vitality, strength & adaptability",
    description:
      "An earthy Australian jasper traditionally worn for stamina, flexibility and steady forward movement.",
    image: "/images/bracelets/mookaite-jasper.jpeg",
    imageAlt: "Mookaite Jasper bracelet with earthy red and yellow stone beads",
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
    focal: "50% 30%",
  },
  {
    label: "Event",
    title: "Astro Mahesh Conclave",
    caption: "Times Internet · Season 1",
    image: "/images/recognition/astro-mahesh-conclave.jpeg",
    imageAlt:
      "Chandan Girdhar at the Times Internet presents Astro Mahesh Conclave backdrop",
    focal: "50% 45%",
  },
  {
    label: "Recognition",
    title: "Astro Mahesh honour",
    caption: "Honoured on stage at the conclave",
    image: "/images/recognition/astro-mahesh-award.jpeg",
    imageAlt: "Chandan Girdhar receiving the Astro Mahesh award on stage",
    focal: "50% 45%",
  },
  {
    label: "Celebrity",
    title: "With a celebrity guest",
    caption: "At the BrahmKawach studio",
    image: "/images/recognition/owner-with-celebrity.jpeg",
    imageAlt:
      "Chandan Girdhar with a celebrity guest holding BrahmKawach gift pouches",
    focal: "50% 45%",
  },
  {
    label: "Vastu",
    title: "Reading a doorway",
    caption: "On-site Vastu assessment",
    image: "/images/recognition/vastu-site-indoor.jpeg",
    imageAlt:
      "Chandan Girdhar holding a brass measuring instrument at a doorway during a Vastu assessment",
    focal: "50% 36%",
  },
  {
    label: "Vastu",
    title: "At the entrance",
    caption: "On-site Vastu assessment",
    image: "/images/recognition/vastu-site-exterior.jpeg",
    imageAlt:
      "Chandan Girdhar checking an exterior brick entrance with a brass measuring instrument",
    focal: "50% 32%",
  },
  {
    label: "Studio",
    title: "At the studio desk",
    caption: "Notes before a session",
    image: "/images/recognition/studio-notes.jpeg",
    imageAlt: "Chandan Girdhar writing notes at his studio desk",
    focal: "50% 40%",
  },
  {
    label: "Client visit",
    title: "A community visit",
    caption: "In person, at their office",
    image: "/images/recognition/community-visit.jpeg",
    imageAlt: "A group at their office during a community visit",
    focal: "50% 45%",
  },
  {
    label: "Award",
    title: "Dhruvtara Astro Foundation",
    caption: "Honoured at the foundation's event",
    image: "/images/recognition/dhruvtara-award.jpeg",
    imageAlt:
      "Chandan Girdhar holding an award on stage at the Dhruvtara Astro Foundation event",
    focal: "50% 38%",
  },
  {
    label: "Conclave",
    title: "With Shri Radha Krishan ji",
    caption: "Finance Minister · Astro Mahesh Conclave",
    image: "/images/recognition/astro-mahesh-finance-minister.jpeg",
    imageAlt:
      "Chandan Girdhar with Finance Minister Shri Radha Krishan ji at the Astro Mahesh Conclave",
    focal: "50% 38%",
  },
  {
    label: "Conclave",
    title: "With a guest at the conclave",
    caption: "Astro Mahesh Conclave",
    image: "/images/recognition/conclave-guest.jpeg",
    imageAlt: "Chandan Girdhar with a guest at the Astro Mahesh Conclave",
    focal: "50% 30%",
  },
  {
    label: "Gurdwara",
    title: "Manila gurdwara",
    caption: "Manila, Philippines",
    image: "/images/recognition/manila-gurdwara.jpeg",
    imageAlt:
      "Chandan Girdhar in a yellow robe and garland at the Manila gurdwara in the Philippines",
    focal: "50% 30%",
  },
  {
    label: "Awards",
    title: "A shelf of honours",
    caption: "Trophies, plaques and certificates",
    image: "/images/recognition/awards-shelf.jpeg",
    imageAlt:
      "A shelf of awards, trophies and certificates presented to Chandan Girdhar",
    focal: "50% 50%",
    wide: true,
  },
];

export const heroPromises = [
  { title: "100% natural", note: "Crystal, not glass" },
  { title: "Imported", note: "Sourced with care" },
  { title: "Energetically curated", note: "Chosen by hand" },
  { title: "Gift-ready", note: "Packed with intent" },
] as const;

export const marqueeWords = [
  "Vedic consultations",
  "Chosen by hand",
  "Delhi",
  "Uttarakhand",
  "Chandigarh",
  "Noida",
  "Ludhiana",
  "Private sessions",
  "Gift-ready",
  "Natural crystal",
] as const;

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
