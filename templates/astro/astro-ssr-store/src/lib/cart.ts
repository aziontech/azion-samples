import type { AstroSession } from 'astro';
import { hasProduct } from './catalog';

/** Quantity of each product in the cart, by product slug. */
export type Cart = Record<string, number>;

export const MAX_QUANTITY = 10;

export async function readCart(session: AstroSession | undefined): Promise<Cart> {
  return (await session?.get('cart')) ?? {};
}

export function countItems(cart: Cart): number {
  return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
}

/** A copy of the cart with `quantity` units of a product. Zero removes the product. */
export function withQuantity(cart: Cart, slug: string, quantity: number): Cart {
  const next = { ...cart };
  if (quantity <= 0 || !hasProduct(slug)) delete next[slug];
  else next[slug] = Math.min(quantity, MAX_QUANTITY);
  return next;
}
