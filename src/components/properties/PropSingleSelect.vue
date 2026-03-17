<script setup lang="ts">
import type { SingleSelectElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropFormCommon from "./PropFormCommon.vue";
import OptionsEditor from "./shared/OptionsEditor.vue";

const props = defineProps<{ element: SingleSelectElement }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}
</script>

<template>
  <div class="space-y-3">
    <PropFormCommon :element="element" @update="emit('update', $event)" />
    <hr class="border-gray-200 dark:border-gray-700" />
    <PropField label="Options">
      <OptionsEditor
        :model-value="element.options"
        @update:model-value="onUpdate('options', $event)"
      />
    </PropField>
    <PropField label="Default Value">
      <input
        :value="element.defaultValue"
        @input="
          onUpdate('defaultValue', ($event.target as HTMLInputElement).value)
        "
        placeholder="Match an option value"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
  </div>
</template>
