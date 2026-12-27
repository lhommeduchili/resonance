import type { MetadataRoute } from "next";
import { canonicalHome, PUBLIC_LANGUAGES } from "@/lib/seo/public";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return (["en", "es-CL"] as const).map((locale) => ({
    url: canonicalHome(locale),
    alternates: { languages: PUBLIC_LANGUAGES },
  }));
}
