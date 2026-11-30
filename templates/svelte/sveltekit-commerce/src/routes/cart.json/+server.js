import { createCart, addToCart, updateCart } from '#utils/shopify.js';
import { error, json } from '@sveltejs/kit';

/** @type {import('./$types').RequestHandler} */
export async function POST() {
  await createCart();

  return json({ data: {} });
}

/** @type {import('./$types').RequestHandler} */
export async function PUT({ request }) {
  const body = await request.json();
  const response = await updateCart(body);

  if (response.status === 200) {
    return json({ data: response.body.data });
  }

  error(response.status);
}

/** @type {import('./$types').RequestHandler} */
export async function PATCH({ request }) {
  const body = await request.json();
  const response = await addToCart(body);

  if (response.status === 200) {
    return json({ data: response.body.data });
  }

  error(response.status);
}
