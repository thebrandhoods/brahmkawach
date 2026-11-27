import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://brahmkawach.com",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://brahmkawach.com/consultations",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
