<script setup lang="ts">
import type { SeparatorElement } from "@/models/types";

defineProps<{
  element: SeparatorElement;
  mode: "builder" | "preview";
}>();
</script>

<template>
  <hr
    v-if="element.variant === 'line'"
    class="border-gray-300 dark:border-gray-600 my-2"
    :style="{ borderTopWidth: `${element.thickness}px` }"
  />
  <div v-else class="my-2" :style="{ height: `${element.thickness * 16}px` }" />
</template>
