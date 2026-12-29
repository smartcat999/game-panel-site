"use client";

import { useEffect } from "react";
import { DEFAULT_LOCALE, getLocaleSpec, type SiteLocale } from "@/app/lib/i18n/config";

export default function LocaleHtmlLang({ locale }: { locale: SiteLocale }) {
  useEffect(() => {
    const spec = getLocaleSpec(locale);
    document.documentElement.lang = spec.hreflang;
    return () => {
      document.documentElement.lang = getLocaleSpec(DEFAULT_LOCALE).hreflang;
    };
  }, [locale]);

  return null;
}
