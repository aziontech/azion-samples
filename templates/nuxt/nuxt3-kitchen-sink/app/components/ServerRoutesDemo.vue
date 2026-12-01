<script setup>
const { data } = useFetch('/api/hello', { server: false });
</script>

<template>
  <div class="bg-light p-6 rounded">
    <div class="mb-4 font-medium text-lg">Returned JSON:</div>
    <div class="text-primary p-4 rounded bg-dark">
      {{ data ?? 'Loading…' }}
    </div>
  </div>
</template>
