<script setup lang="ts">
import type { FormElement } from "@/models/types";
import { useElementMap } from "@/composables/useElementMap";

const props = defineProps<{
  element: FormElement;
  selected?: boolean;
  mode?: "builder" | "preview";
}>();

const emit = defineEmits<{
  select: [];
  remove: [];
  duplicate: [];
}>();

const { mapTypeToComponent } = useElementMap();
</script>

<template>
  <div
    @click.stop="emit('select')"
    :class="[
      'relative group rounded-lg transition-all p-2',
      mode === 'preview'
        ? ''
        : selected
          ? 'ring-2 ring-blue-500 bg-blue-50/50 dark:bg-blue-900/20'
          : 'hover:ring-1 hover:ring-gray-300 dark:hover:ring-gray-600',
    ]"
  >
    <!-- Toolbar (builder mode only) -->
    <div
      v-if="mode !== 'preview'"
      class="absolute -top-3 right-2 hidden group-hover:flex gap-1 bg-white dark:bg-gray-700 rounded-md shadow-md px-1.5 py-1 z-10 border border-gray-200 dark:border-gray-600"
    >
      <button
        class="drag-handle cursor-grab p-0.5 hover:text-blue-500 transition-colors"
        title="Drag"
      >
        <i class="ri-draggable text-sm"></i>
      </button>
      <button
        @click.stop="emit('duplicate')"
        class="p-0.5 hover:text-blue-500 transition-colors"
        title="Duplicate"
      >
        <i class="ri-file-copy-line text-sm"></i>
      </button>
      <button
        @click.stop="emit('remove')"
        class="p-0.5 hover:text-red-500 transition-colors"
        title="Delete"
      >
        <i class="ri-delete-bin-line text-sm"></i>
      </button>
    </div>

    <!-- Rendered element -->
    <component
      :is="mapTypeToComponent(element.type)"
      :element="element"
      :mode="mode ?? 'builder'"
    />
  </div>
</template>
