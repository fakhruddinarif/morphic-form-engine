<script setup lang="ts">
import type { ImageElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropSelect from "./shared/PropSelect.vue";

const props = defineProps<{ element: ImageElement }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}

const widthOptions = [
  { label: "Auto", value: "auto" },
  { label: "Full Width", value: "full" },
];
</script>

<template>
  <div class="space-y-3">
    <PropField label="Image URL">
      <input
        :value="element.url"
        @input="onUpdate('url', ($event.target as HTMLInputElement).value)"
        placeholder="https://..."
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Alt Text">
      <input
        :value="element.altText"
        @input="onUpdate('altText', ($event.target as HTMLInputElement).value)"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Width">
      <PropSelect
        :model-value="element.width"
        @update:model-value="onUpdate('width', $event)"
        :options="widthOptions"
      />
    </PropField>
  </div>
</template>
