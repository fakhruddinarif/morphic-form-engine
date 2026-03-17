<script setup lang="ts">
import type { InputNumberElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropFormCommon from "./PropFormCommon.vue";

const props = defineProps<{ element: InputNumberElement }>();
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
      <input
        type="number"
        :value="element.defaultValue ?? ''"
        @input="
          onUpdate(
            'defaultValue',
            ($event.target as HTMLInputElement).value
              ? Number(($event.target as HTMLInputElement).value)
              : null,
          )
        "
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Min Value">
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
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Max Value">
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
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
  </div>
</template>
