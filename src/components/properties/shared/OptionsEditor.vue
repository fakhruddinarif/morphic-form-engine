<script setup lang="ts">
import type { SelectOption } from "@/models/types";

const model = defineModel<SelectOption[]>({ required: true });

function addOption() {
  const idx = model.value.length + 1;
  model.value.push({ label: `Option ${idx}`, value: `option_${idx}` });
}

function removeOption(index: number) {
  model.value.splice(index, 1);
}

function updateLabel(index: number, value: string) {
  model.value[index].label = value;
}

function updateValue(index: number, value: string) {
  model.value[index].value = value;
}
</script>

<template>
  <div class="space-y-2">
    <div
      v-for="(opt, index) in model"
      :key="index"
      class="flex items-center gap-2"
    >
      <input
        :value="opt.label"
        @input="updateLabel(index, ($event.target as HTMLInputElement).value)"
        placeholder="Label"
        class="flex-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
      <input
        :value="opt.value"
        @input="updateValue(index, ($event.target as HTMLInputElement).value)"
        placeholder="Value"
        class="flex-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
      <button
        @click="removeOption(index)"
        class="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
        :disabled="model.length <= 1"
        :class="model.length <= 1 ? 'opacity-30 cursor-not-allowed' : ''"
      >
        <i class="ri-close-line text-sm"></i>
      </button>
    </div>
    <button
      @click="addOption"
      class="flex items-center gap-1 text-sm text-blue-500 hover:text-blue-600 transition-colors"
    >
      <i class="ri-add-line"></i>
      Add Option
    </button>
  </div>
</template>
