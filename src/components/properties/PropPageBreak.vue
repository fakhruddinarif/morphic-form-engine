<script setup lang="ts">
import type { PageBreakElement } from "@/models/types";

defineProps<{ element: PageBreakElement }>();
</script>

<template>
  <div class="text-sm text-gray-500 dark:text-gray-400">
    <p>Page Break element has no configurable properties.</p>
    <p class="mt-2">
      It creates a page break when exporting to PDF or printing.
    </p>
  </div>
</template>
