<script setup lang="ts">
import type { InputPhoneElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropFormCommon from "./PropFormCommon.vue";

const props = defineProps<{ element: InputPhoneElement }>();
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
        type="tel"
        :value="element.defaultValue"
        @input="
          onUpdate('defaultValue', ($event.target as HTMLInputElement).value)
        "
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Regex Pattern">
      <input
        :value="element.regex"
        @input="onUpdate('regex', ($event.target as HTMLInputElement).value)"
        placeholder="e.g. ^\+62[0-9]{8,12}$"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm font-mono text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
  </div>
</template>
