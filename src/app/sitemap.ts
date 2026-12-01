import type { MetadataRoute } from "next";
import { docsFlat, site } from "@/lib/site";

// Required for `output: "export"`: generate sitemap.xml at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    ...docsFlat.map((doc) => ({
      url: `${site.url}${doc.href}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: doc.href === "/docs/" ? 0.9 : 0.7,
    })),
  ];
}
