// @ts-check
import { defineConfig, envField } from 'astro/config';
import azion, { objectStorageCache, objectStorageSession } from '@aziontech/presets/astro';

// https://astro.build/config
export default defineConfig({
  // Pages are rendered on demand, in an Azion Function. `/about` and the 404 page opt out with `prerender = true`.
  output: 'server',
  adapter: azion(),

  // The cart and the admin sign-in live in `Astro.session`, stored in the Object Storage bucket of the project.
  session: {
    driver: objectStorageSession(),
    ttl: 60 * 60 * 24 * 7,
  },

  // Rendered pages are kept in the memory of the function and in Object Storage.
  cache: { provider: objectStorageCache() },

  // Cache rules by route. A product page sets its own rule in the page, with `Astro.cache.set()`.
  routeRules: {
    '/': { maxAge: 60, swr: 300, tags: ['products', 'catalog'] },
    '/api/products.json': { maxAge: 60, swr: 300, tags: ['products', 'catalog'] },
  },

  env: {
    schema: {
      // Opens /admin and authorizes POST /api/revalidate. Set your own value in the environment of the function.
      ADMIN_TOKEN: envField.string({ context: 'server', access: 'secret', default: 'azion-demo' }),
    },
  },
});
