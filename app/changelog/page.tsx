import { getAllReleases } from "./_lib/releases";
import { ChangelogClient } from "./_components/ChangelogClient";

export default function ChangelogPage() {
  const { releases, latestDesktop, latestLite, liteArchive } = getAllReleases();
  return (
    <ChangelogClient
      releases={releases}
      latestDesktop={latestDesktop}
      latestLite={latestLite}
      liteArchive={liteArchive}
    />
  );
}
