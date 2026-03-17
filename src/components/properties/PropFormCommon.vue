<script setup lang="ts">
import type { FormFieldBase } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropToggle from "./shared/PropToggle.vue";

const props = defineProps<{ element: FormFieldBase }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}
</script>

<template>
  <div class="space-y-3">
    <PropField label="Label">
      <input
        :value="element.label"
        @input="onUpdate('label', ($event.target as HTMLInputElement).value)"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Placeholder">
      <input
        :value="element.placeholder"
        @input="
          onUpdate('placeholder', ($event.target as HTMLInputElement).value)
        "
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Help Text">
      <input
        :value="element.helpText"
        @input="onUpdate('helpText', ($event.target as HTMLInputElement).value)"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Field Name (key)">
      <input
        :value="element.name"
        @input="onUpdate('name', ($event.target as HTMLInputElement).value)"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm font-mono text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Required">
      <PropToggle
        :model-value="element.required"
        @update:model-value="onUpdate('required', $event)"
      />
    </PropField>
  </div>
</template>
