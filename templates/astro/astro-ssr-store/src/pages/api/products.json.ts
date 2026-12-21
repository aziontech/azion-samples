import type { APIRoute } from 'astro';
import { listProducts } from '../../lib/catalog';

// A JSON endpoint, cached by the `/api/products.json` rule of `routeRules` in astro.config.mjs.
export const GET: APIRoute = async () =>
  Response.json({
    generatedAt: new Date().toISOString(),
    products: await listProducts(),
  });
