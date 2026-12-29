import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/docs/docs-theme.css";
import {
  buildLocaleAlternates,
  getLocaleSpec,
  isNonDefaultLocale,
  localizePath,
  SITE_ORIGIN,
} from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const t = getMessages(locale);
  const spec = getLocaleSpec(locale);

  return {
    title: t.seo.changelogTitle,
    description: t.seo.changelogDesc,
    alternates: buildLocaleAlternates("/changelog", locale),
    openGraph: {
      type: "website",
      locale: spec.ogLocale,
      url: `${SITE_ORIGIN}${localizePath("/changelog", locale)}`,
      siteName: "GamePanel",
      title: t.seo.changelogTitle,
      description: t.seo.changelogDesc,
    },
  };
}

export default function LocalizedChangelogLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
