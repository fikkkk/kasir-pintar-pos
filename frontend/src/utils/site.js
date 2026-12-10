/**
 * Resolves the live website URL and host dynamically from the current origin,
 * with an optional VITE_SITE_URL override for custom deployments.
 */
const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, '');

export const SITE_URL =
  configuredSiteUrl ||
  (typeof window !== 'undefined' ? window.location.origin : 'https://kasir-pintar-pos.vercel.app');

export const SITE_HOST = (() => {
  try {
    return new URL(SITE_URL).host;
  } catch {
    return typeof window !== 'undefined' ? window.location.host : 'kasir-pintar-pos.vercel.app';
  }
})();
