<script setup lang="ts">
import type { FormElement } from "@/models/types";
import { useFormStore } from "@/store/formStore";
import CanvasElement from "./CanvasElement.vue";
import draggable from "vuedraggable";

const model = defineModel<FormElement[]>({ required: true });

const formStore = useFormStore();

function onMove(evt: { draggedContext?: { element?: { type?: string } } }) {
  const draggedType = evt.draggedContext?.element?.type;
  if (draggedType === "section" || draggedType === "columns") {
    return false;
  }
  return true;
}
</script>

<template>
  <draggable
    v-model="model"
    :group="{ name: 'elements', pull: true, put: true }"
    :move="onMove"
    item-key="id"
    ghost-class="opacity-30"
    class="min-h-[60px] border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-2 space-y-2 transition-colors"
  >
    <template #item="{ element }">
      <CanvasElement
        :element="element"
        :selected="formStore.selectedId === element.id"
        @select="formStore.selectElement(element.id)"
        @remove="formStore.removeElement(element.id)"
        @duplicate="formStore.duplicateElement(element.id)"
      />
    </template>
  </draggable>
</template>
