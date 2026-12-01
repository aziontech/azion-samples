<template>
  <div class="">
    <div v-if="status === 'pending'">Loading ...</div>
    <div v-else>
      <div v-for="post in posts" :key="post.id" class="mb-4">
        <div class="mb-1 font-bold">
          {{ post.title }}
        </div>
        <div class="text-sm">
          {{ post.body }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { status, data: posts } = useLazyFetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
watch(posts, (newPosts) => {
  console.log(newPosts);
  // Because posts starts out null, you won't have access
  // to its contents immediately, but you can watch it.
});
</script>
