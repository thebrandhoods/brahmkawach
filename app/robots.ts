import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://brahmkawach.com/sitemap.xml",
    host: "https://brahmkawach.com",
  };
}
