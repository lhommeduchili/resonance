import type { Metadata } from "next";
import { buildLocalizedPath, type Locale } from "@/lib/i18n/config";

export const SITE_URL = "https://resonance.lhommeduchili.xyz";
export const PROJECT_URL = "https://github.com/lhommeduchili/resonance";

export const PUBLIC_COPY = {
  en: {
    title: "resonance — peer-to-peer radio field",
    description: "Explore a peer-to-peer radio field and discover live broadcasts through spatial audio and a generative simulation.",
    language: "English",
    openGraphLocale: "en_US",
  },
  "es-CL": {
    title: "resonance — campo de radio entre pares",
    description: "Explora un campo de radio entre pares y descubre transmisiones en vivo mediante audio espacial y una simulación generativa.",
    language: "Español (Chile)",
    openGraphLocale: "es_CL",
  },
} as const satisfies Record<Locale, {
  title: string;
  description: string;
  language: string;
  openGraphLocale: string;
}>;

// Region variants share the same localized content; choose one canonical per
// language while preserving all four runtime routes and their regional context.
export function canonicalHome(locale: Locale): string {
  return SITE_URL + buildLocalizedPath(locale === "es-CL" ? "cl" : "global", locale);
}

export const PUBLIC_LANGUAGES = {
  en: canonicalHome("en"),
  "es-CL": canonicalHome("es-CL"),
  "x-default": canonicalHome("en"),
};

export function publicHomeMetadata(locale: Locale): Metadata {
  const copy = PUBLIC_COPY[locale];
  const canonical = canonicalHome(locale);
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical, languages: PUBLIC_LANGUAGES },
    openGraph: {
      type: "website",
      siteName: "resonance",
      url: canonical,
      title: copy.title,
      description: copy.description,
      locale: copy.openGraphLocale,
      alternateLocale: PUBLIC_COPY[locale === "en" ? "es-CL" : "en"].openGraphLocale,
    },
    twitter: {
      card: "summary",
      title: copy.title,
      description: copy.description,
    },
  };
}

export function publicHomeStructuredData(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "resonance",
    description: PUBLIC_COPY[locale].description,
    url: canonicalHome(locale),
    inLanguage: locale,
    applicationCategory: "MultimediaApplication",
    browserRequirements: "JavaScript and WebRTC",
    sameAs: PROJECT_URL,
  };
}

export const OPERATIONAL_ROBOTS: Metadata["robots"] = {
  index: false,
  follow: false,
};
