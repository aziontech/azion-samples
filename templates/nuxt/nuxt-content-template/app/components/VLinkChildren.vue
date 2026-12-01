<script setup lang="ts">
import type { ContentNavigationItem } from "@nuxt/content";

type Props = {
  topics: ContentNavigationItem[] | undefined;
};

defineProps<Props>();
</script>

<template>
  <div :key="topic.path" v-for="(topic, index) in topics" class="pl-4">
    <NuxtLink :to="topic.path">
      <span v-if="topics && index < topics?.length - 1">├</span
      ><span v-else>└</span> <span v-if="topic.children">📁</span
      ><span v-else>📃</span>
      {{ topic.title }}
    </NuxtLink>
    <VLinkChildren :topics="topic.children" />
  </div>
</template>
