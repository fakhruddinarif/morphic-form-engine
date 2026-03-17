<script setup lang="ts">
import type { TextElement } from "@/models/types";

defineProps<{
  element: TextElement;
  mode: "builder" | "preview";
}>();
</script>

<template>
  <p
    :class="[
      'text-gray-700 dark:text-gray-300 whitespace-pre-wrap',
      element.fontSize === 'sm' ? 'text-sm' : '',
      element.fontSize === 'base' ? 'text-base' : '',
      element.fontSize === 'lg' ? 'text-lg' : '',
    ]"
  >
    {{ element.content }}
  </p>
</template>
