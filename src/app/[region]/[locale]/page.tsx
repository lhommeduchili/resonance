import type { Metadata } from "next";
import { publicHomeMetadata, publicHomeStructuredData } from "@/lib/seo/public";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { resolveLocalizedRuntime, type LocalizedRouteParams } from "@/lib/i18n/route";

export async function generateMetadata({
  params,
}: { params: Promise<LocalizedRouteParams> }): Promise<Metadata> {
  const { locale } = resolveLocalizedRuntime(await params);
  return publicHomeMetadata(locale);
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<LocalizedRouteParams>;
}) {
  const runtime = resolveLocalizedRuntime(await params);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(publicHomeStructuredData(runtime.locale)).replace(/</g, "\\u003c"),
        }}
      />
      <HomeScreen messages={runtime.messages} locale={runtime.locale} />
    </>
  );
}
