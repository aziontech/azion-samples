// @ts-check
import { defineConfig } from 'astro/config';
import azion, { objectStorageCache } from '@aziontech/presets/astro';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: azion(),

  // Every page asks the Hacker News API before it renders. The route cache keeps a rendered page for a while,
  // so most requests are answered without calling the API again.
  cache: { provider: objectStorageCache() },

  // `maxAge`: seconds a cached page is served as it is.
  // `swr`: seconds after that in which the cached page is still served, while a new one is rendered in the background.
  routeRules: {
    // Story lists: /, /new, /show, /ask and /job, with their `?page=` variants
    '/[...stories]': { maxAge: 60, swr: 300, tags: ['lists'] },
    // A story and its comments
    '/stories/[id]': { maxAge: 120, swr: 600, tags: ['stories'] },
    // A user profile changes rarely
    '/users/[id]': { maxAge: 600, swr: 3600, tags: ['users'] },
  },
});
