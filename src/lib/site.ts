// Public address of the live website. Search engines are told this is the
// official address of every page (canonical links, sitemap, share links).
export const SITE_URL = "https://www.nium.org.in";

export function pageUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
