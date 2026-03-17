<script setup lang="ts">
defineProps<{
  options: { label: string; value: string }[];
}>();

const model = defineModel<string>({ required: true });
</script>

<template>
  <select
    :value="model"
    @change="model = ($event.target as HTMLSelectElement).value"
    class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
  >
    <option v-for="opt in options" :key="opt.value" :value="opt.value">
      {{ opt.label }}
    </option>
  </select>
</template>
