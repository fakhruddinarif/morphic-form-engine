<script setup lang="ts">
import type { TextareaElement } from "@/models/types";

defineProps<{
  element: TextareaElement;
  mode: "builder" | "preview";
}>();
</script>

<template>
  <div class="space-y-1">
    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
      {{ element.label }}
      <span v-if="element.required" class="text-red-500 ml-0.5">*</span>
    </label>
    <textarea
      :placeholder="element.placeholder"
      :value="element.defaultValue"
      :disabled="mode === 'builder'"
      :required="element.required"
      :minlength="element.min ?? undefined"
      :maxlength="element.max ?? undefined"
      rows="3"
      class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed resize-y transition-colors"
    />
    <p v-if="element.helpText" class="text-xs text-gray-500 dark:text-gray-400">
      {{ element.helpText }}
    </p>
  </div>
</template>
