import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import LocaleHtmlLang from "@/app/components/LocaleHtmlLang";
import { isNonDefaultLocale, NON_DEFAULT_LOCALES } from "@/app/lib/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((l) => ({ locale: l.code }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();

  return (
    <>
      <LocaleHtmlLang locale={locale} />
      {children}
    </>
  );
}
