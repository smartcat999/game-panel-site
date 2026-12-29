import { notFound } from "next/navigation";
import { DocArticleView } from "@/app/docs/_components/DocArticleView";
import { getDefaultDoc } from "@/app/docs/_lib/docs";
import { isNonDefaultLocale } from "@/app/lib/i18n/config";

export default async function LocalizedDocsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();

  const doc = getDefaultDoc(locale);
  if (!doc) notFound();
  return <DocArticleView doc={doc} locale={locale} />;
}
