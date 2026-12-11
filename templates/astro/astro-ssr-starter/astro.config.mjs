import { defineConfig } from 'astro/config';
import azion from '@aziontech/presets/astro';

// https://astro.build/config
export default defineConfig({
  // Every page is rendered on demand, in an Azion Function.
  // A page that sets `export const prerender = true` is still built once and served from Object Storage.
  output: 'server',
  adapter: azion(),
});
