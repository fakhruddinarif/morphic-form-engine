<script setup lang="ts">
import type { ColumnsElement } from "@/models/types";
import { uid } from "@/utils/uid";
import PropField from "./shared/PropField.vue";
import PropToggle from "./shared/PropToggle.vue";

const props = defineProps<{ element: ColumnsElement }>();
const emit = defineEmits<{ update: [Record<string, unknown>] }>();

function onUpdate(key: string, value: unknown) {
  emit("update", { [key]: value });
}

function addColumn() {
  const cols = [...props.element.columns, { id: uid(), children: [] }];
  emit("update", { columns: cols });
}

function removeColumn() {
  if (props.element.columns.length <= 1) return;
  const cols = props.element.columns.slice(0, -1);
  emit("update", { columns: cols });
}
</script>

<template>
  <div class="space-y-3">
    <PropField label="Columns">
      <div class="flex items-center gap-2">
        <button
          @click="removeColumn"
          :disabled="element.columns.length <= 1"
          class="px-2 py-1 rounded border border-gray-300 dark:border-gray-600 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-30 transition-colors"
        >
          <i class="ri-subtract-line"></i>
        </button>
        <span
          class="text-sm font-medium text-gray-900 dark:text-gray-100 min-w-[2ch] text-center"
        >
          {{ element.columns.length }}
        </span>
        <button
          @click="addColumn"
          :disabled="element.columns.length >= 4"
          class="px-2 py-1 rounded border border-gray-300 dark:border-gray-600 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-30 transition-colors"
        >
          <i class="ri-add-line"></i>
        </button>
      </div>
    </PropField>
    <PropField label="Gap (px)">
      <input
        type="number"
        :value="element.gap"
        @input="
          onUpdate('gap', Number(($event.target as HTMLInputElement).value))
        "
        min="0"
        max="64"
        class="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </PropField>
    <PropField label="Stack on Mobile">
      <PropToggle
        :model-value="element.stackOnMobile"
        @update:model-value="onUpdate('stackOnMobile', $event)"
      />
    </PropField>
  </div>
</template>
