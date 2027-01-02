import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocArticleView } from "../_components/DocArticleView";
import { getAllDocSlugs, getDocBySlug } from "../_lib/docs";
import { buildLocaleAlternates, DEFAULT_LOCALE } from "@/app/lib/i18n/config";

export const dynamicParams = false;

function readDocModifiedISO(slug: string[]): string | undefined {
  try {
    const p = path.join(process.cwd(), "content", "docs", ...slug) + ".md";
    return fs.statSync(p).mtime.toISOString();
  } catch {
    return undefined;
  }
}

export function generateStaticParams() {
  return getAllDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return {};
  const canonicalPath = `/docs/${slug.join("/")}`;
  const isGameDoc = slug[0] === "games";
  const keywords = isGameDoc
    ? [
        doc.title,
        `${doc.title}开服`,
        `${doc.title}开服教程`,
        `${doc.title}多人联机`,
        `${doc.title}专服搭建`,
        "GamePanel Desktop",
        "GamePanel Lite",
      ]
    : [doc.title, doc.groupTitle, "GamePanel", "游戏服务器开服教程"];

  return {
    title: doc.title,
    description: doc.description || undefined,
    keywords,
    alternates: buildLocaleAlternates(canonicalPath, DEFAULT_LOCALE),
    openGraph: {
      type: "article",
      locale: "zh_CN",
      url: `https://gamepanel.site${canonicalPath}`,
      siteName: "GamePanel",
      title: `${doc.title} — GamePanel 文档`,
      description: doc.description || undefined,
      images: [
        {
          url: "/docs/screenshots/desktop-overview.png",
          width: 1280,
          height: 800,
          alt: `${doc.title} — GamePanel`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${doc.title} — GamePanel 文档`,
      description: doc.description || undefined,
      images: ["/docs/screenshots/desktop-overview.png"],
    },
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();
  const docUrl = `https://gamepanel.site/docs/${slug.join("/")}`;
  const dateModified = readDocModifiedISO(slug);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: doc.title,
      description: doc.description || doc.title,
      url: docUrl,
      inLanguage: "zh-CN",
      ...(dateModified ? { dateModified } : {}),
      publisher: {
        "@type": "Organization",
        name: "GamePanel",
        url: "https://gamepanel.site",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "首页", item: "https://gamepanel.site" },
        { "@type": "ListItem", position: 2, name: "使用文档", item: "https://gamepanel.site/docs" },
        { "@type": "ListItem", position: 3, name: doc.title, item: docUrl },
      ],
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <DocArticleView doc={doc} />
    </>
  );
}
