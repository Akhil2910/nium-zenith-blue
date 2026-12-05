import localPaths from "@/data/team-photo-paths.json";

const portraits: Readonly<Record<string, string>> = localPaths;

/** Only replace recovered CDN portraits; new admin uploads keep their URLs. */
export function resolveTeamPhoto(photoUrl: string | null): string | null {
  if (!photoUrl) return null;
  try {
    const url = new URL(photoUrl, "https://nium.org.in");
    return portraits[url.pathname] ?? photoUrl;
  } catch {
    return photoUrl;
  }
}