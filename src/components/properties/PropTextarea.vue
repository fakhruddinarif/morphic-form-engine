<script setup lang="ts">
import type { TextareaElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropFormCommon from "./PropFormCommon.vue";

const props = defineProps<{ element: TextareaElement }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}
</script>

<template>
  <div class="space-y-3">
    <PropFormCommon :element="element" @update="emit('update', $event)" />
    <hr class="border-gray-200 dark:border-gray-700" />
    <PropField label="Default Value">
      <textarea
        :value="element.defaultValue"
        @input="
          onUpdate('defaultValue', ($event.target as HTMLTextAreaElement).value)
        "
        rows="2"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y transition-colors"
      />
    </PropField>
    <PropField label="Min Length">
      <input
        type="number"
        :value="element.min ?? ''"
        @input="
          onUpdate(
            'min',
            ($event.target as HTMLInputElement).value
              ? Number(($event.target as HTMLInputElement).value)
              : null,
          )
        "
        min="0"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Max Length">
      <input
        type="number"
        :value="element.max ?? ''"
        @input="
          onUpdate(
            'max',
            ($event.target as HTMLInputElement).value
              ? Number(($event.target as HTMLInputElement).value)
              : null,
          )
        "
        min="0"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Regex Pattern">
      <input
        :value="element.regex"
        @input="onUpdate('regex', ($event.target as HTMLInputElement).value)"
        placeholder="e.g. ^[A-Z].*"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm font-mono text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
  </div>
</template>
