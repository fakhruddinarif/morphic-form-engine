<script setup lang="ts">
import type { HeadingElement } from "@/models/types";

defineProps<{
  element: HeadingElement;
  mode: "builder" | "preview";
}>();
</script>

<template>
  <component
    :is="element.level"
    :class="[
      'font-bold text-gray-900 dark:text-gray-100',
      element.level === 'h1' ? 'text-3xl' : '',
      element.level === 'h2' ? 'text-2xl' : '',
      element.level === 'h3' ? 'text-xl' : '',
      element.level === 'h4' ? 'text-lg' : '',
      element.level === 'h5' ? 'text-base' : '',
      element.level === 'h6' ? 'text-sm' : '',
      element.textAlign === 'left' ? 'text-left' : '',
      element.textAlign === 'center' ? 'text-center' : '',
      element.textAlign === 'right' ? 'text-right' : '',
    ]"
  >
    {{ element.text }}
  </component>
</template>
