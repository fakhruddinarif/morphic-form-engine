<script setup lang="ts">
import type { SectionElement } from "@/models/types";
import { useElementMap } from "@/composables/useElementMap";
import NestedDropZone from "@/components/builder/NestedDropZone.vue";

const props = defineProps<{
  element: SectionElement;
  mode: "builder" | "preview";
}>();

const { mapTypeToComponent } = useElementMap();
</script>

<template>
  <div
    :class="[
      'p-4 rounded-lg',
      element.showBorder ? 'border border-gray-300 dark:border-gray-600' : '',
    ]"
  >
    <h3
      v-if="element.title"
      class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1"
    >
      {{ element.title }}
    </h3>
    <p
      v-if="element.description"
      class="text-sm text-gray-500 dark:text-gray-400 mb-3"
    >
      {{ element.description }}
    </p>

    <NestedDropZone v-if="mode === 'builder'" v-model="element.children" />

    <div v-else class="space-y-3">
      <component
        v-for="child in element.children"
        :key="child.id"
        :is="mapTypeToComponent(child.type)"
        :element="child"
        mode="preview"
      />
    </div>
  </div>
</template>
