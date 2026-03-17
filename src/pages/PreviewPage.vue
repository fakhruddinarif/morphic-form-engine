<script setup lang="ts">
import { useFormStore } from "@/store/formStore";
import { useElementMap } from "@/composables/useElementMap";

const formStore = useFormStore();
const { mapTypeToComponent } = useElementMap();
</script>

<template>
  <main class="flex-1 overflow-y-auto bg-white dark:bg-gray-900 print:bg-white">
    <div class="max-w-3xl mx-auto w-full px-6 py-8 space-y-4">
      <div
        v-if="formStore.fields.length === 0"
        class="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-500"
      >
        <i class="ri-file-list-3-line text-5xl mb-3"></i>
        <p class="text-lg font-medium">No form fields yet</p>
        <p class="text-sm">
          Go to the
          <router-link to="/" class="text-blue-500 underline"
            >Editor</router-link
          >
          to build your form.
        </p>
      </div>

      <template v-for="field in formStore.fields" :key="field.id">
        <component
          :is="mapTypeToComponent(field.type)"
          :element="field"
          mode="preview"
        />
      </template>
    </div>
  </main>
</template>
