import type { MetadataRoute } from "next";
import { site } from "@/site";

/** Same URLs, priorities and change frequencies as the original sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${site.url}/about.html`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/history.html`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/players.html`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/sponsor.html`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ];
}
