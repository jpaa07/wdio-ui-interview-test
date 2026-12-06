export type BrandKey = 'holland' | 'seabourn';

export interface Brand {
  key: BrandKey;
  name: string;
  baseUrl: string;
  logoLabel: string;
}

export const BRANDS: Brand[] = [
  {
    key: 'holland',
    name: 'Holland America Line',
    baseUrl: 'https://www.hollandamerica.com/en',
    logoLabel: 'Holland America Line Logo',
  },
  {
    key: 'seabourn',
    name: 'Seabourn',
    baseUrl: 'https://www.seabourn.com/en',
    logoLabel: 'Seabourn Logo',
  },
];

/**
 * Resolves the brand under test from the BRAND env var.
 */
export function getBrand(key: string | undefined = process.env.BRAND): Brand {
  const normalized = (key ?? 'holland').toLowerCase() as BrandKey;
  const brand = BRANDS.find((brand) => brand.key === normalized);
  if (!brand) {
    throw new Error(`Unknown BRAND "${key}". Use one of: ${BRANDS.map((brand) => brand.key).join(', ')}`);
  }
  return brand;
}
