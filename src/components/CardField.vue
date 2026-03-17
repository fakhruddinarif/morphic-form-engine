<script setup lang="ts">
interface Props {
  icon?: string;
  name?: string;
}

withDefaults(defineProps<Props>(), {
  icon: "ri-add-line",
  name: "New Field",
});
</script>

<template>
  <div
    class="bg-white dark:bg-gray-800 rounded-lg shadow p-2 w-full h-full text-gray-900 dark:text-gray-100 border border-gray-600 dark:border-gray-500 cursor-pointer hover:shadow-lg transition-shadow flex items-center justify-center"
  >
    <div class="flex flex-col items-center justify-center gap-2">
      <i :class="`${icon} text-2xl`"></i>
      <span class="text-xs font-medium text-center line-clamp-2">{{
        name
      }}</span>
    </div>
  </div>
</template>
