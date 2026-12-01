# Nuxt Content

Nuxt Content reads the `content/` directory in your project, parses `.md`, `.yml`, `.csv` and `.json` files to create a powerful data layer for your application. Use Vue components in Markdown with the MDC syntax.

## Install the the `@nuxt/content` module:

#### `yarn`

```js
yarn add --dev @nuxt/content
```

#### `npm`

```js
npm install --save-dev @nuxt/content
```

#### `pnpm`

```js
pnpm add -D @nuxt/content
```

## Then, add @nuxt/content to the modules section of nuxt.config.ts:

#### `nuxt.config.ts`

```js
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  content: {
    // https://content.nuxt.com/docs/getting-started/configuration
  },
});
```

## Define a collection

Collections tell Nuxt Content which files to read and how to query them:

#### `content.config.ts`

```ts
import { defineCollection, defineContentConfig } from '@nuxt/content';

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**/*.md',
    }),
  },
});
```

## Render Pages

To render content pages, add a catch-all route that queries the collection and renders the result with the `ContentRenderer` component:

#### `/app/pages/\[...slug\].vue`

```vue
<script setup>
const route = useRoute();
const { data: page } = await useAsyncData(route.path, () =>
  queryCollection('content').path(route.path).first()
);
</script>

<template>
  <main>
    <ContentRenderer v-if="page" :value="page" />
  </main>
</template>
```

Now just place your markdown files inside the `content/` directory in the root directory of your project. This template was built using Nuxt Content, so take a look at the code to see a working example!

Nuxt Content stores the parsed files in a SQLite database, which isn't available on the Azion runtime. That's why this template prerenders its Markdown pages at build time, while server routes and middleware still run on the edge.
