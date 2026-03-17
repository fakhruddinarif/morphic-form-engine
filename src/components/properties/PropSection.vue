<script setup lang="ts">
import type { SectionElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropToggle from "./shared/PropToggle.vue";

const props = defineProps<{ element: SectionElement }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}
</script>

<template>
  <div class="space-y-3">
    <PropField label="Title">
      <input
        :value="element.title"
        @input="onUpdate('title', ($event.target as HTMLInputElement).value)"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Description">
      <textarea
        :value="element.description"
        @input="
          onUpdate('description', ($event.target as HTMLTextAreaElement).value)
        "
        rows="2"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y transition-colors"
      />
    </PropField>
    <PropField label="Show Border">
      <PropToggle
        :model-value="element.showBorder"
        @update:model-value="onUpdate('showBorder', $event)"
      />
    </PropField>
  </div>
</template>
