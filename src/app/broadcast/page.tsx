import type { Metadata } from "next";
import { OPERATIONAL_ROBOTS } from "@/lib/seo/public";
import { redirect } from "next/navigation";
import { getDefaultLocalizedPath } from "@/lib/i18n/route";

export const metadata: Metadata = {
  title: "resonance — broadcast terminal",
  robots: OPERATIONAL_ROBOTS,
};

export default function BroadcastRedirectPage() {
  redirect(getDefaultLocalizedPath("broadcast"));
}
