export interface LocaleSpec {
  code: string;
  hreflang: string;
  ogLocale: string;
  label: string;
  shortLabel: string;
  prefix: string;
}

export const DEFAULT_LOCALE = "zh" as const;

export const SUPPORTED_LOCALES = [
  {
    code: "zh",
    hreflang: "zh-CN",
    ogLocale: "zh_CN",
    label: "简体中文",
    shortLabel: "中文",
    prefix: "",
  },
  {
    code: "en",
    hreflang: "en",
    ogLocale: "en_US",
    label: "English",
    shortLabel: "EN",
    prefix: "/en",
  },
] as const satisfies readonly LocaleSpec[];

export type SiteLocale = (typeof SUPPORTED_LOCALES)[number]["code"];
export type NonDefaultLocale = Exclude<SiteLocale, typeof DEFAULT_LOCALE>;

export const NON_DEFAULT_LOCALES: readonly (typeof SUPPORTED_LOCALES)[number][] =
  SUPPORTED_LOCALES.filter((l) => l.code !== DEFAULT_LOCALE);

export const SITE_ORIGIN = "https://gamepanel.site";

export function isSupportedLocale(raw: string): raw is SiteLocale {
  return SUPPORTED_LOCALES.some((l) => l.code === raw);
}

export function isNonDefaultLocale(raw: string): raw is NonDefaultLocale {
  return raw !== DEFAULT_LOCALE && isSupportedLocale(raw);
}

export function getLocaleSpec(locale: SiteLocale) {
  return SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0];
}

export function localizePath(basePath: string, locale: SiteLocale): string {
  const normalized = basePath.startsWith("/") ? basePath : `/${basePath}`;
  const spec = getLocaleSpec(locale);
  if (!spec.prefix) return normalized;
  if (normalized === "/") return spec.prefix;
  return `${spec.prefix}${normalized}`;
}

export function stripLocalePrefix(pathname: string): { locale: SiteLocale; basePath: string } {
  const clean = pathname || "/";
  for (const spec of NON_DEFAULT_LOCALES) {
    if (clean === spec.prefix) {
      return { locale: spec.code, basePath: "/" };
    }
    if (clean.startsWith(`${spec.prefix}/`)) {
      return { locale: spec.code, basePath: clean.slice(spec.prefix.length) || "/" };
    }
  }
  return { locale: DEFAULT_LOCALE, basePath: clean };
}

function isLocalizableBasePath(basePath: string): boolean {
  return (
    basePath === "/" ||
    basePath === "/changelog" ||
    basePath === "/docs" ||
    basePath.startsWith("/docs/")
  );
}

export function switchPathnameLocale(pathname: string, targetLocale: SiteLocale): string {
  const { basePath } = stripLocalePrefix(pathname);
  if (!isLocalizableBasePath(basePath)) {
    return localizePath("/", targetLocale);
  }
  return localizePath(basePath, targetLocale);
}

export function buildLocaleAlternates(basePath: string, currentLocale: SiteLocale) {
  const languages: Record<string, string> = {};
  for (const spec of SUPPORTED_LOCALES) {
    languages[spec.hreflang] = localizePath(basePath, spec.code);
  }
  languages["x-default"] = localizePath(basePath, DEFAULT_LOCALE);
  return {
    canonical: localizePath(basePath, currentLocale),
    languages,
  };
}
