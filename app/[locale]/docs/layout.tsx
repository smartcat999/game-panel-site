import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "@/app/docs/docs-theme.css";
import { DocsShell } from "@/app/docs/_components/DocsShell";
import { getDocsSearchIndex } from "@/app/docs/_lib/docs";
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
    title: {
      default: t.seo.docsTitle,
      template: t.seo.docsTitleTemplate,
    },
    description: t.seo.docsDesc,
    alternates: buildLocaleAlternates("/docs", locale),
    openGraph: {
      type: "website",
      locale: spec.ogLocale,
      url: `${SITE_ORIGIN}${localizePath("/docs", locale)}`,
      siteName: "GamePanel",
      title: t.seo.docsTitle,
      description: t.seo.docsDesc,
    },
  };
}

export default async function LocalizedDocsLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();

  const searchDocs = getDocsSearchIndex(locale);
  return (
    <DocsShell searchDocs={searchDocs} locale={locale}>
      {children}
    </DocsShell>
  );
}
