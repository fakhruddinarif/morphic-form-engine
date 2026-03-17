<script setup lang="ts">
import BuilderSidebar from "@/components/builder/BuilderSidebar.vue";
import BuilderCanvas from "@/components/builder/BuilderCanvas.vue";
import PropertiesPanel from "@/components/builder/PropertiesPanel.vue";
import { useLayout } from "@/composables/useLayout";

const { showSidebar, closeSidebar } = useLayout();
</script>

<template>
  <div class="flex flex-1 overflow-hidden">
    <!-- Mobile sidebar overlay -->
    <div
      v-if="showSidebar"
      class="fixed inset-0 bg-black/50 z-30 lg:hidden"
      @click="closeSidebar()"
    />

    <!-- Sidebar -->
    <div
      :class="[
        'w-72 shrink-0 z-40 transition-transform duration-200',
        'lg:relative lg:translate-x-0',
        showSidebar
          ? 'fixed inset-y-14 left-0 translate-x-0'
          : 'fixed -translate-x-full lg:translate-x-0',
      ]"
    >
      <BuilderSidebar class="h-full" />
    </div>

    <!-- Canvas -->
    <BuilderCanvas class="flex-1 min-w-0" />

    <!-- Properties -->
    <div class="hidden lg:block w-72 shrink-0">
      <PropertiesPanel class="h-full" />
    </div>
  </div>
</template>
