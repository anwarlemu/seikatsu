import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { versions } from "@/lib/versions";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, priority: 1 },
    ...versions.map(({ slug }) => ({ url: `${siteUrl}/${slug}`, priority: 0.8 })),
  ];
}
