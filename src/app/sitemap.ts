import type { MetadataRoute } from "next";
import { site, procedures } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...procedures.items.map((p) => ({
      url: `${site.url}/procedimentos/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
