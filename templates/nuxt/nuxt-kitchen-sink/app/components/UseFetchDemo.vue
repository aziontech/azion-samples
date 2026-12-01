<template>
  <div class="w-full rounded bg-light p-6 mb-8">
    <div v-for="post in posts" :key="post.id" class="mb-4">
      <div class="mb-1 font-bold">
        {{ post.title }}
      </div>
      <div class="text-sm">
        {{ post.body }}
      </div>
    </div>
  </div>
</template>

<script setup>
const { data: posts } = await useFetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
</script>
