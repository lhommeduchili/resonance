import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { canonicalHome, OPERATIONAL_ROBOTS, PUBLIC_COPY, PUBLIC_LANGUAGES, SITE_URL, publicHomeMetadata, publicHomeStructuredData } from "./public";

describe("public discovery contract", () => {
  it("canonicalizes identical regional language variants and reciprocates language links", () => {
    expect(canonicalHome("en")).toBe(SITE_URL + "/global/en");
    expect(canonicalHome("es-CL")).toBe(SITE_URL + "/cl/es-CL");
    for (const locale of ["en", "es-CL"] as const) {
      const metadata = publicHomeMetadata(locale);
      expect(metadata.alternates).toEqual({ canonical: canonicalHome(locale), languages: PUBLIC_LANGUAGES });
      expect(metadata.description).toBe(PUBLIC_COPY[locale].description);
      expect(metadata.openGraph).toMatchObject({ url: canonicalHome(locale), description: PUBLIC_COPY[locale].description });
      expect(publicHomeStructuredData(locale)).toMatchObject({
        "@type": "WebApplication",
        url: canonicalHome(locale),
        description: PUBLIC_COPY[locale].description,
      });
    }
  });

  it("lists only canonical listening homes and permits crawlers to see operational noindex", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      canonicalHome("en"), canonicalHome("es-CL"),
    ]);
    expect(sitemap().every((entry) => !entry.url.includes("broadcast"))).toBe(true);
    expect(robots()).toMatchObject({
      rules: { userAgent: "*", allow: "/" },
      sitemap: SITE_URL + "/sitemap.xml",
    });
    expect(OPERATIONAL_ROBOTS).toEqual({ index: false, follow: false });
  });
});
