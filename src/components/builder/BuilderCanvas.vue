<script setup lang="ts">
import { useFormStore } from "@/store/formStore";
import CanvasElement from "./CanvasElement.vue";
import draggable from "vuedraggable";

const formStore = useFormStore();
</script>

<template>
  <main
    class="h-full overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4"
    @click="formStore.selectElement(null)"
  >
    <div class="max-w-3xl mx-auto">
      <draggable
        v-model="formStore.fields"
        :group="{ name: 'elements', pull: true, put: true }"
        item-key="id"
        ghost-class="opacity-30"
        handle=".drag-handle"
        :animation="200"
        class="space-y-2 min-h-[200px]"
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

      <!-- Empty state -->
      <div
        v-if="formStore.fields.length === 0"
        class="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-500"
      >
        <i class="ri-drag-drop-line text-5xl mb-3"></i>
        <p class="text-lg font-medium">Drag fields here</p>
        <p class="text-sm">
          Drag elements from the left sidebar to start building your form
        </p>
      </div>
    </div>
  </main>
</template>
