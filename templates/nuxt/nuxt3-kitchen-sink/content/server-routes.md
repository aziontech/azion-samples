# Server Routes

Nuxt automatically scans files inside the `~/server/api` directory to register API and server handlers with HMR (Hot Module Reloading) support.

Each file should export a default function defined with `defineEventHandler()`, which can return JSON data, a `Promise`, or a `Response`. This API can now be called universally using `await $fetch('/api/hello')`.

#### `/server/api/hello.ts`

```ts
export default defineEventHandler(() => {
  return {
    message: 'Hello, World!',
  };
});
```

#### `/app/pages/index.vue`

```vue
<script setup>
const { data } = await useFetch('/api/hello');
</script>

<template>
  <div>
    <div>Returned JSON:</div>
    <div>
      {{ data }}
    </div>
  </div>
</template>
```

### Result

:ServerRoutesDemo
