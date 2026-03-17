<script setup lang="ts">
import type { ColumnsElement } from "@/models/types";
import { useElementMap } from "@/composables/useElementMap";
import NestedDropZone from "@/components/builder/NestedDropZone.vue";

const props = defineProps<{
  element: ColumnsElement;
  mode: "builder" | "preview";
}>();

const { mapTypeToComponent } = useElementMap();
</script>

<template>
  <div
    class="grid"
    :class="[element.stackOnMobile ? 'max-sm:!grid-cols-1' : '']"
    :style="{
      gridTemplateColumns: `repeat(${element.columns.length}, 1fr)`,
      gap: `${element.gap}px`,
    }"
  >
    <div v-for="col in element.columns" :key="col.id" class="min-h-[60px]">
      <NestedDropZone v-if="mode === 'builder'" v-model="col.children" />

      <div v-else class="space-y-3">
        <component
          v-for="child in col.children"
          :key="child.id"
          :is="mapTypeToComponent(child.type)"
          :element="child"
          mode="preview"
        />
      </div>
    </div>
  </div>
</template>
