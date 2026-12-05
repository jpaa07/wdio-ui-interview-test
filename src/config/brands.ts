/**
 * Brand catalogue.
 *
 * Holland America Line and Seabourn run on the same web platform, so the page objects are
 * shared and only the brand-specific data (URLs, labels and the few selectors that differ)
 * lives here. Adding a brand means adding one entry to this file.
 */
export type BrandKey = 'hal' | 'sbn';

export interface Brand {
  /** Short key used in env vars, report folders and file names. */
  key: BrandKey;
  /** Human-readable brand name used in test titles and reports. */
  name: string;
  /** Home page URL. Locale is not forced: the site may redirect (e.g. /en -> /es) by geo/cookies. */
  baseUrl: string;
  /** Registrable domain the browser must stay on. */
  domain: string;
  /** Language-independent aria-label of the header logo link. */
  logoLabel: string;
  /** Brand-specific "Search" CTA in the home page cruise search widget. */
  searchButtonSelector: string;
  /** Brand name expected in the Find a Cruise page <title>, which is localised but keeps the brand. */
  findACruiseTitle: RegExp;
}

export const BRANDS: Record<BrandKey, Brand> = {
  hal: {
    key: 'hal',
    name: 'Holland America Line',
    baseUrl: 'https://www.hollandamerica.com/en',
    domain: 'hollandamerica.com',
    logoLabel: 'Holland America Line Logo',
    searchButtonSelector: 'button.find-your-cruise__cta__btn[data-automation-id$="find-cruise-desktop"]',
    findACruiseTitle: /cruis|crucer|kreuzfahrt/i,
  },
  sbn: {
    key: 'sbn',
    name: 'Seabourn',
    baseUrl: 'https://www.seabourn.com/en',
    domain: 'seabourn.com',
    logoLabel: 'Seabourn Logo',
    searchButtonSelector: 'button[data-component="button-component"][data-automation-id$="-Search"]',
    findACruiseTitle: /seabourn/i,
  },
};

/**
 * Resolves the brand under test from the BRAND env var (set by the npm scripts).
 * Fails fast with a helpful message instead of silently testing the wrong site.
 */
export function getBrand(key: string | undefined = process.env.BRAND): Brand {
  const normalised = (key ?? 'hal').toLowerCase() as BrandKey;
  const brand = BRANDS[normalised];
  if (!brand) {
    throw new Error(`Unknown BRAND "${key}". Use one of: ${Object.keys(BRANDS).join(', ')}`);
  }
  return brand;
}
