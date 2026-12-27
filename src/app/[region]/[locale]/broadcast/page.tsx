import type { Metadata } from "next";
import { OPERATIONAL_ROBOTS } from "@/lib/seo/public";
import { BroadcastTerminalScreen } from "@/components/screens/BroadcastTerminalScreen";
import { resolveLocalizedRuntime, type LocalizedRouteParams } from "@/lib/i18n/route";
import { getCuratorialGraphs } from "@/lib/curation/actions";

export async function generateMetadata({
  params,
}: { params: Promise<LocalizedRouteParams> }): Promise<Metadata> {
  const { locale } = resolveLocalizedRuntime(await params);
  return {
    title: locale === "es-CL" ? "resonance — terminal de transmisión" : "resonance — broadcast terminal",
    robots: OPERATIONAL_ROBOTS,
  };
}

export default async function LocalizedBroadcastPage({
  params,
}: {
  params: Promise<LocalizedRouteParams>;
}) {
  const runtime = resolveLocalizedRuntime(await params);
  const curatorialGraphs = await getCuratorialGraphs();

  return <BroadcastTerminalScreen messages={runtime.messages} curatorialGraphs={curatorialGraphs} />;
}
