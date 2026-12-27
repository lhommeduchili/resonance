import type { Metadata } from "next";
import { publicHomeMetadata } from "@/lib/seo/public";
import { redirect } from "next/navigation";
import { getDefaultLocalizedPath } from "@/lib/i18n/route";

export const metadata: Metadata = publicHomeMetadata("en");

export default function RootPage() {
  redirect(getDefaultLocalizedPath());
}
