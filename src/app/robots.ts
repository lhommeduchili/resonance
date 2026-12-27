import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/public";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // Preserve the existing general crawl policy. Search and training crawler
    // policies are separate decisions. Operational routes have page-level
    // noindex directives, so allow retrieval of those directives.
    rules: { userAgent: "*", allow: "/" },
    sitemap: SITE_URL + "/sitemap.xml",
  };
}
