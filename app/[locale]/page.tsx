import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import HeroEditorialStage from "@/app/components/HeroEditorialStage";
import GameShowcaseGrid from "@/app/components/GameShowcaseGrid";
import QuickStartClosing from "@/app/components/QuickStartClosing";
import { getAllReleases } from "@/app/changelog/_lib/releases";
import { getAnnouncementMeta } from "@/app/lib/catalog";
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
  return NON_DEFAULT_LOCALES.map((l) => ({ locale: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const t = getMessages(locale);
  const spec = getLocaleSpec(locale);
  const pageUrl = `${SITE_ORIGIN}${localizePath("/", locale)}`;

  return {
    title: t.seo.siteTitle,
    description: t.seo.siteDesc,
    keywords: [
      "GamePanel",
      "open source game server panel",
      "multiplayer game server manager",
      "Palworld dedicated server",
      "Don't Starve Together server",
      "Minecraft server panel",
      "Terraria tModLoader server",
      "Counter-Strike 1.6 server",
      "Docker game server",
      "self-hosted game panel",
    ],
    alternates: buildLocaleAlternates("/", locale),
    openGraph: {
      type: "website",
      locale: spec.ogLocale,
      url: pageUrl,
      siteName: "GamePanel",
      title: t.seo.siteTitle,
      description: t.seo.siteDesc,
      images: [
        {
          url: "/docs/screenshots/desktop-overview.png",
          width: 1280,
          height: 800,
          alt: "GamePanel Multiplayer Game Server Manager",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.siteTitle,
      description: t.seo.siteDesc,
      images: ["/docs/screenshots/desktop-overview.png"],
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();

  const announcement = getAnnouncementMeta();
  const { latestDesktop, latestLite } = getAllReleases(locale);
  const t = getMessages(locale);
  const spec = getLocaleSpec(locale);
  const pageUrl = `${SITE_ORIGIN}${localizePath("/", locale)}`;

  const windowsUrl =
    latestDesktop?.windowsUrl ||
    "https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-windows-amd64.exe";
  const macosUrl =
    latestDesktop?.macosUrl ||
    "https://gamepanel.site/downloads/desktop/latest/GamePanel-Desktop-darwin-arm64.dmg";

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "GamePanel",
      url: pageUrl,
      inLanguage: spec.hreflang,
      description: t.seo.siteDesc,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "GamePanel",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Windows, macOS, Linux",
      softwareVersion: latestDesktop?.version || latestLite?.version || "v2.3.19",
      url: pageUrl,
      downloadUrl: windowsUrl,
      license: "https://github.com/smartcat999/game-panel-lite/blob/main/LICENSE",
      screenshot: "https://gamepanel.site/docs/screenshots/desktop-overview.png",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: t.seo.siteDesc,
    },
  ];

  return (
    <div className="min-h-[100dvh] bg-[var(--site-bg)] text-[var(--site-ink)] antialiased transition-colors duration-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader locale={locale} />

      <main>
        <HeroEditorialStage
          announcement={announcement}
          windowsUrl={windowsUrl}
          macosUrl={macosUrl}
          locale={locale}
        />

        <GameShowcaseGrid locale={locale} />

        <QuickStartClosing locale={locale} />
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
