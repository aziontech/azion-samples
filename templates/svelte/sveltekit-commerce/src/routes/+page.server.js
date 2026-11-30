import { getAllCollections } from '#utils/shopify.js';
import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
  const res = await getAllCollections();
  if (res.status === 200) {
    const products = res.body?.data?.collections?.edges;

    if (products) {
      return { products };
    }
    error(404);
  } else {
    error(res.status);
  }
}
