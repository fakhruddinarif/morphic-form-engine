<script setup lang="ts">
defineProps<{
  label: string;
}>();
</script>

<template>
  <div class="space-y-1">
    <label
      class="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide"
    >
      {{ label }}
    </label>
    <slot />
  </div>
</template>
