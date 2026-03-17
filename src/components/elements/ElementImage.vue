<script setup lang="ts">
import type { ImageElement } from "@/models/types";

defineProps<{
  element: ImageElement;
  mode: "builder" | "preview";
}>();
</script>

<template>
  <div v-if="element.url" class="overflow-hidden rounded-lg">
    <img
      :src="element.url"
      :alt="element.altText"
      :class="[
        'rounded-lg object-cover',
        element.width === 'full' ? 'w-full' : 'max-w-xs',
      ]"
    />
  </div>
  <div
    v-else
    class="flex items-center justify-center h-32 bg-gray-100 dark:bg-gray-700 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600"
  >
    <div class="text-center text-gray-400">
      <i class="ri-image-line text-3xl"></i>
      <p class="text-xs mt-1">No image URL set</p>
    </div>
  </div>
</template>
