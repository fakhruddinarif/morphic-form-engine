<script setup lang="ts">
import type { PageBreakElement } from "@/models/types";

defineProps<{
  element: PageBreakElement;
  mode: "builder" | "preview";
}>();
</script>

<template>
  <div
    v-if="mode === 'builder'"
    class="flex items-center gap-3 py-2 text-gray-400 dark:text-gray-500"
  >
    <div
      class="flex-1 border-t-2 border-dashed border-gray-300 dark:border-gray-600"
    ></div>
    <span class="text-xs font-medium uppercase tracking-wider">Page Break</span>
    <div
      class="flex-1 border-t-2 border-dashed border-gray-300 dark:border-gray-600"
    ></div>
  </div>
  <div v-else class="page-break" />
</template>
