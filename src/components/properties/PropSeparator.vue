<script setup lang="ts">
import type { SeparatorElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropSelect from "./shared/PropSelect.vue";

const props = defineProps<{ element: SeparatorElement }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}

const variantOptions = [
  { label: "Line", value: "line" },
  { label: "Spacer", value: "spacer" },
];
</script>

<template>
  <div class="space-y-3">
    <PropField label="Variant">
      <PropSelect
        :model-value="element.variant"
        @update:model-value="onUpdate('variant', $event)"
        :options="variantOptions"
      />
    </PropField>
    <PropField label="Thickness">
      <input
        type="number"
        :value="element.thickness"
        @input="
          onUpdate(
            'thickness',
            Number(($event.target as HTMLInputElement).value),
          )
        "
        min="1"
        max="10"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
  </div>
</template>
