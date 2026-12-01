# Edge Functions

Edge Functions allow you to deliver content to your site's visitors with speed and personalization. They are deployed globally on Azion's Edge Network and enable you to move server-side logic to the Edge, close to your visitors.

#### `/server/api/info.ts`

```ts
export default defineEventHandler((event) => {
  const ipHeader = getRequestHeader(event, 'x-forwarded-for');
  const ip = ipHeader ? ipHeader.split(',')[0].trim() : '-';
  const userAgentHeader = getRequestHeader(event, 'user-agent');
  const ua = userAgentHeader ? decodeURIComponent(userAgentHeader) : '-';

  return {
    ip,
    ua,
    generatedAt: new Date().toISOString(),
  };
});
```

#### `/app/components/EdgeDemo.vue`

```vue
<script setup>
const { data: info } = useFetch('/api/info', { server: false });
</script>

<template>
  <div>
    <div>Your IP address: {{ info?.ip }}</div>
    <div>Your User Agent: {{ info?.ua }}</div>
    <div>Generated at: {{ info?.generatedAt }}</div>
  </div>
</template>
```

## Result

:EdgeDemo
