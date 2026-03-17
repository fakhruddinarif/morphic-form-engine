<script setup lang="ts">
import type { TextElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropSelect from "./shared/PropSelect.vue";

const props = defineProps<{ element: TextElement }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}

const fontSizeOptions = [
  { label: "Small", value: "sm" },
  { label: "Normal", value: "base" },
  { label: "Large", value: "lg" },
];
</script>

<template>
  <div class="space-y-3">
    <PropField label="Content">
      <textarea
        :value="element.content"
        @input="
          onUpdate('content', ($event.target as HTMLTextAreaElement).value)
        "
        rows="4"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y transition-colors"
      />
    </PropField>
    <PropField label="Font Size">
      <PropSelect
        :model-value="element.fontSize"
        @update:model-value="onUpdate('fontSize', $event)"
        :options="fontSizeOptions"
      />
    </PropField>
  </div>
</template>
