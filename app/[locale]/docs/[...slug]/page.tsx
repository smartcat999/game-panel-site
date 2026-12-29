import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocArticleView } from "@/app/docs/_components/DocArticleView";
import { getAllDocSlugs, getDocBySlug } from "@/app/docs/_lib/docs";
import {
  buildLocaleAlternates,
  getLocaleSpec,
  isNonDefaultLocale,
  localizePath,
  NON_DEFAULT_LOCALES,
  SITE_ORIGIN,
} from "@/app/lib/i18n/config";
import { getMessages } from "@/app/lib/i18n/messages";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getAllDocSlugs();
  return NON_DEFAULT_LOCALES.flatMap((l) =>
    slugs.map((slug) => ({ locale: l.code, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const doc = getDocBySlug(slug, locale);
  if (!doc) return {};

  const t = getMessages(locale);
  const spec = getLocaleSpec(locale);
  const basePath = `/docs/${slug.join("/")}`;
  const localizedPath = localizePath(basePath, locale);

  return {
    title: doc.title,
    description: doc.description || undefined,
    alternates: buildLocaleAlternates(basePath, locale),
    openGraph: {
      type: "article",
      locale: spec.ogLocale,
      url: `${SITE_ORIGIN}${localizedPath}`,
      siteName: "GamePanel",
      title: `${doc.title} — ${t.seo.docsCrumb}`,
      description: doc.description || undefined,
    },
  };
}

export default async function LocalizedDocPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) notFound();

  const doc = getDocBySlug(slug, locale);
  if (!doc) notFound();

  const t = getMessages(locale);
  const spec = getLocaleSpec(locale);
  const basePath = `/docs/${slug.join("/")}`;
  const docUrl = `${SITE_ORIGIN}${localizePath(basePath, locale)}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: doc.title,
      description: doc.description || doc.title,
      url: docUrl,
      inLanguage: doc.isFallbackLocale ? "zh-CN" : spec.hreflang,
      publisher: {
        "@type": "Organization",
        name: "GamePanel",
        url: SITE_ORIGIN,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t.seo.homeCrumb,
          item: `${SITE_ORIGIN}${localizePath("/", locale)}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: t.seo.docsCrumb,
          item: `${SITE_ORIGIN}${localizePath("/docs", locale)}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: doc.title,
          item: docUrl,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <DocArticleView doc={doc} locale={locale} />
    </>
  );
}
