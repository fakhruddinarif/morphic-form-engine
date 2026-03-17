<script setup lang="ts">
import type { DropdownElement } from "@/models/types";

defineProps<{
  element: DropdownElement;
  mode: "builder" | "preview";
}>();
</script>

<template>
  <div class="space-y-1">
    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
      {{ element.label }}
      <span v-if="element.required" class="text-red-500 ml-0.5">*</span>
    </label>
    <select
      :value="element.defaultValue"
      :disabled="mode === 'builder'"
      :required="element.required"
      class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
    >
      <option value="" disabled>
        {{ element.placeholder || "Select an option" }}
      </option>
      <option
        v-for="opt in element.options"
        :key="opt.value"
        :value="opt.value"
      >
        {{ opt.label }}
      </option>
    </select>
    <p v-if="element.helpText" class="text-xs text-gray-500 dark:text-gray-400">
      {{ element.helpText }}
    </p>
  </div>
</template>
