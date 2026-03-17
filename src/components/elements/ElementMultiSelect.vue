<script setup lang="ts">
import type { MultiSelectElement } from "@/models/types";

defineProps<{
  element: MultiSelectElement;
  mode: "builder" | "preview";
}>();
</script>

<template>
  <div class="space-y-1">
    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
      {{ element.label }}
      <span v-if="element.required" class="text-red-500 ml-0.5">*</span>
    </label>
    <div class="space-y-2">
      <label
        v-for="opt in element.options"
        :key="opt.value"
        class="flex items-center gap-2 cursor-pointer"
        :class="mode === 'builder' ? 'pointer-events-none opacity-70' : ''"
      >
        <input
          type="checkbox"
          :value="opt.value"
          :checked="element.defaultValue.includes(opt.value)"
          :disabled="mode === 'builder'"
          class="w-4 h-4 text-blue-500 rounded border-gray-300 dark:border-gray-600 focus:ring-blue-500"
        />
        <span class="text-sm text-gray-700 dark:text-gray-300">{{
          opt.label
        }}</span>
      </label>
    </div>
    <p v-if="element.helpText" class="text-xs text-gray-500 dark:text-gray-400">
      {{ element.helpText }}
    </p>
  </div>
</template>
