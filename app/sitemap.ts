import { MetadataRoute } from "next";

const BASE_URL = "https://e-cig.bot";

const SEO_PAGES = [
  "/vape-laws-by-state",
  "/fda-approved-vapes",
  "/vape-tax-by-state",
  "/is-vaping-legal",
  "/juul-ban-update",
  "/how-to-quit-vaping",
  "/vape-age-requirements",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const seoPages = SEO_PAGES.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date("2025-06-01"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...seoPages,
  ];
}
