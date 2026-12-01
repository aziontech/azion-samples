<script setup>
// Fetched from the browser so every visit runs `/api/info` on the edge,
// even though this page itself is prerendered.
const { data: info } = useFetch('/api/info', { server: false });
</script>

<template>
  <div class="bg-light p-6 rounded">
    <div>Hello from the Edge!</div>
    <div>
      Your IP address: <span>{{ info?.ip ?? '…' }}</span>
    </div>
    <div>
      Your User Agent: <span>{{ info?.ua ?? '…' }}</span>
    </div>
    <div>
      Generated at: <span>{{ info?.generatedAt ?? '…' }}</span>
    </div>
  </div>
</template>
