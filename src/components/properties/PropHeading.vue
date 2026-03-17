<script setup lang="ts">
import type { HeadingElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropSelect from "./shared/PropSelect.vue";

const props = defineProps<{ element: HeadingElement }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}

const levelOptions = [
  { label: "H1", value: "h1" },
  { label: "H2", value: "h2" },
  { label: "H3", value: "h3" },
  { label: "H4", value: "h4" },
  { label: "H5", value: "h5" },
  { label: "H6", value: "h6" },
];

const alignOptions = [
  { label: "Left", value: "left" },
  { label: "Center", value: "center" },
  { label: "Right", value: "right" },
];
</script>

<template>
  <div class="space-y-3">
    <PropField label="Text">
      <input
        :value="element.text"
        @input="onUpdate('text', ($event.target as HTMLInputElement).value)"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Level">
      <PropSelect
        :model-value="element.level"
        @update:model-value="onUpdate('level', $event)"
        :options="levelOptions"
      />
    </PropField>
    <PropField label="Alignment">
      <div
        class="flex rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden"
      >
        <button
          v-for="opt in alignOptions"
          :key="opt.value"
          @click="onUpdate('textAlign', opt.value)"
          :class="[
            'flex-1 py-1.5 text-sm font-medium transition-colors',
            element.textAlign === opt.value
              ? 'bg-blue-500 text-white'
              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600',
          ]"
        >
          {{ opt.label }}
        </button>
      </div>
    </PropField>
  </div>
</template>
