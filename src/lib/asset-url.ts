/** Prefix a root-relative path with the deploy base path (e.g. /my-repo on GitHub Pages). */
const env = (import.meta as { env?: { BASE_URL?: string } }).env;
export const BASE_PATH: string = (env?.BASE_URL ?? "/").replace(/\/+$/, "");

export function assetUrl(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
