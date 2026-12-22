import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { publishedServices, serviceHref } from "@/lib/services";
import { cities, cityHref } from "@/lib/cities";

// Home + published services + existing city pages.
// Unpublished services (Home Additions) are never listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    ...publishedServices.map((s) => ({
      url: `${SITE_URL}${serviceHref(s.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...cities.map((c) => ({
      url: `${SITE_URL}${cityHref(c.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
