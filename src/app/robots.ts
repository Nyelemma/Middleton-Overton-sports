import type { MetadataRoute } from "next";
import { site } from "@/site";

/** Same as the original robots.txt: allow everything, point at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
