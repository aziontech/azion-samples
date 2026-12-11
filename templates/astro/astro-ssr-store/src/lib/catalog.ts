import { products, type Product } from '../data/products';

/**
 * The catalog of the store.
 *
 * A real store would ask a database or a pricing service here. This module stands in for one:
 * - Every call waits a little, as a request to another service would.
 * - Prices and stock change on their own every 30 seconds.
 *
 * That makes the route cache visible. A cached page keeps the price it was rendered with, and shows a new one
 * only after its cache entry expires or is invalidated (see /admin).
 */

/** How often the pricing service publishes new prices. */
export const PRICE_WINDOW_SECONDS = 30;
/** Time one call to the pricing service takes. */
const SERVICE_DELAY_MS = 250;

export interface LiveProduct extends Product {
  /** Current price, in cents. */
  price: number;
  /** Units in stock. */
  stock: number;
  /** When the pricing service published this price, in milliseconds since the epoch. */
  pricedAt: number;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** A number between 0 and 1 that is always the same for the same text. */
function hash01(text: string): number {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967295;
}

function priceOf(product: Product, now: number): LiveProduct {
  const window = Math.floor(now / (PRICE_WINDOW_SECONDS * 1000));
  // Up to 15% above or below the list price, rounded to 10 cents
  const drift = (hash01(`${product.slug}:price:${window}`) - 0.5) * 0.3;
  const price = Math.round((product.basePrice * (1 + drift)) / 10) * 10;
  const stock = Math.floor(hash01(`${product.slug}:stock:${window}`) * 40);
  return { ...product, price, stock, pricedAt: window * PRICE_WINDOW_SECONDS * 1000 };
}

/** Every product, with its current price and stock. */
export async function listProducts(): Promise<LiveProduct[]> {
  await wait(SERVICE_DELAY_MS);
  const now = Date.now();
  return products.map((product) => priceOf(product, now));
}

/** One product with its current price and stock, or `undefined` when the slug is unknown. */
export async function getProduct(slug: string): Promise<LiveProduct | undefined> {
  await wait(SERVICE_DELAY_MS);
  const product = products.find((candidate) => candidate.slug === slug);
  return product && priceOf(product, Date.now());
}

export function hasProduct(slug: string): boolean {
  return products.some((product) => product.slug === slug);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}
