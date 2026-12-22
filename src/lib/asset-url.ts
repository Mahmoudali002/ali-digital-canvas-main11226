/** Prefix a root-relative path with the deploy base path (e.g. /my-repo on GitHub Pages). */
const env = (import.meta as { env?: { BASE_URL?: string } }).env;
export const BASE_PATH: string = (env?.BASE_URL ?? "/").replace(/\/+$/, "");

export function assetUrl(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) return trimmed;
  if (BASE_PATH && (trimmed === BASE_PATH || trimmed.startsWith(`${BASE_PATH}/`))) {
    return trimmed;
  }
  return `${BASE_PATH}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
}

/** Prefix every candidate URL in a srcset string, keeping its descriptors (e.g. "480w"). */
export function assetSrcSet(srcSet: string): string {
  return srcSet
    .split(",")
    .map((candidate) => {
      const parts = candidate.trim().split(/\s+/).filter(Boolean);
      if (parts.length === 0) return "";
      const [url, ...descriptors] = parts;
      return [assetUrl(url), ...descriptors].join(" ");
    })
    .filter(Boolean)
    .join(", ");
}
