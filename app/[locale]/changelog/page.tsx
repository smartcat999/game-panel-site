import { notFound } from "next/navigation";
import { getAllReleases } from "@/app/changelog/_lib/releases";
import { ChangelogClient } from "@/app/changelog/_components/ChangelogClient";
import { isNonDefaultLocale } from "@/app/lib/i18n/config";

export default async function LocalizedChangelogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();

  const { releases, latestDesktop, latestLite, liteArchive } = getAllReleases(locale);
  return (
    <ChangelogClient
      releases={releases}
      latestDesktop={latestDesktop}
      latestLite={latestLite}
      liteArchive={liteArchive}
      locale={locale}
    />
  );
}
