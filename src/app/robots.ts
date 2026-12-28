import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * Crawling stays allowed even while indexing is off: search engines must be
 * able to read the page to see its noindex tag.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
