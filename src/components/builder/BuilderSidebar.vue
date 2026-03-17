<script setup lang="ts">
import { ref, computed } from "vue";
import draggable from "vuedraggable";
import {
  basicElements,
  layoutElements,
  formElements,
} from "@/models/constants";
import { createDefaultElement } from "@/models/defaults";
import type { CatalogItem } from "@/models/types";
import CardField from "@/components/CardField.vue";

const search = ref("");

function filterItems(items: CatalogItem[]) {
  if (!search.value) return items;
  const q = search.value.toLowerCase();
  return items.filter((item) => item.name.toLowerCase().includes(q));
}

const filteredBasic = computed(() => filterItems(basicElements));
const filteredLayout = computed(() => filterItems(layoutElements));
const filteredForm = computed(() => filterItems(formElements));

function onClone(item: CatalogItem) {
  return createDefaultElement(item.type);
}
</script>

<template>
  <aside
    class="h-full overflow-y-auto border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 space-y-4"
  >
    <!-- Search -->
    <div class="relative">
      <i
        class="ri-search-line absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
      ></i>
      <input
        v-model="search"
        type="text"
        placeholder="Search elements..."
        class="w-full pl-8 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
      />
    </div>

    <!-- Basic Elements -->
    <div v-if="filteredBasic.length">
      <h3
        class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2"
      >
        Basic Elements
      </h3>
      <draggable
        :list="[...filteredBasic]"
        :group="{ name: 'elements', pull: 'clone', put: false }"
        :sort="false"
        :clone="onClone"
        item-key="type"
        class="grid grid-cols-3 gap-2"
      >
        <template #item="{ element }">
          <CardField :icon="element.icon" :name="element.name" />
        </template>
      </draggable>
    </div>

    <!-- Layout Elements -->
    <div v-if="filteredLayout.length">
      <h3
        class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2"
      >
        Layout Elements
      </h3>
      <draggable
        :list="[...filteredLayout]"
        :group="{ name: 'elements', pull: 'clone', put: false }"
        :sort="false"
        :clone="onClone"
        item-key="type"
        class="grid grid-cols-3 gap-2"
      >
        <template #item="{ element }">
          <CardField :icon="element.icon" :name="element.name" />
        </template>
      </draggable>
    </div>

    <!-- Form Elements -->
    <div v-if="filteredForm.length">
      <h3
        class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2"
      >
        Form Elements
      </h3>
      <draggable
        :list="[...filteredForm]"
        :group="{ name: 'elements', pull: 'clone', put: false }"
        :sort="false"
        :clone="onClone"
        item-key="type"
        class="grid grid-cols-3 gap-2"
      >
        <template #item="{ element }">
          <CardField :icon="element.icon" :name="element.name" />
        </template>
      </draggable>
    </div>

    <p
      v-if="
        !filteredBasic.length && !filteredLayout.length && !filteredForm.length
      "
      class="text-sm text-gray-400 text-center py-4"
    >
      No elements found
    </p>
  </aside>
</template>
