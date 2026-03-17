<script setup lang="ts">
import type { MultiSelectElement } from "@/models/types";
import PropField from "./shared/PropField.vue";
import PropFormCommon from "./PropFormCommon.vue";
import OptionsEditor from "./shared/OptionsEditor.vue";

const props = defineProps<{ element: MultiSelectElement }>();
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
  </div>
</template>
