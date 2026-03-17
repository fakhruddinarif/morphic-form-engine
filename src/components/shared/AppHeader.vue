<script setup lang="ts">
import { ref } from "vue";
import { useThemeStore } from "@/store/themeStore";
import { useFormStore } from "@/store/formStore";
import { useExport } from "@/composables/useExport";
import { useLayout } from "@/composables/useLayout";

const themeStore = useThemeStore();
const formStore = useFormStore();
const { exporting, toPdf, toExcel, toWord } = useExport();
const { toggleSidebar } = useLayout();

const showExportMenu = ref(false);

function toggleExportMenu() {
  showExportMenu.value = !showExportMenu.value;
}

function closeExportMenu() {
  showExportMenu.value = false;
}

async function handleExport(type: "pdf" | "excel" | "word") {
  closeExportMenu();
  if (type === "pdf") await toPdf();
  else if (type === "excel") await toExcel();
  else if (type === "word") await toWord();
}
</script>

<template>
  <header
    class="h-14 flex items-center justify-between px-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shrink-0 no-print z-20"
  >
    <div class="flex items-center gap-4">
      <!-- Mobile menu -->
      <button
        class="lg:hidden p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        @click="toggleSidebar()"
      >
        <i class="ri-menu-line text-lg text-gray-700 dark:text-gray-300"></i>
      </button>

      <span
        class="font-bold text-lg text-gray-900 dark:text-gray-100 tracking-tight"
      >
        <i class="ri-shape-line text-blue-500 mr-1"></i>
        Morphic
      </span>

      <nav class="hidden sm:flex items-center gap-1">
        <router-link
          to="/"
          class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          active-class="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
          :class="
            $route.path !== '/'
              ? 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              : ''
          "
        >
          <i class="ri-edit-box-line mr-1"></i>
          Editor
        </router-link>
        <router-link
          to="/preview"
          class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          active-class="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
          :class="
            $route.path !== '/preview'
              ? 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              : ''
          "
        >
          <i class="ri-eye-line mr-1"></i>
          Preview
        </router-link>
      </nav>
    </div>

    <div class="flex items-center gap-2">
      <!-- Clear form -->
      <button
        @click="formStore.clearForm()"
        class="hidden sm:flex items-center gap-1 px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
        :disabled="formStore.fields.length === 0"
        :class="
          formStore.fields.length === 0 ? 'opacity-40 cursor-not-allowed' : ''
        "
      >
        <i class="ri-delete-bin-7-line"></i>
        Clear
      </button>

      <!-- Export dropdown -->
      <div class="relative">
        <button
          @click="toggleExportMenu"
          :disabled="formStore.fields.length === 0 || exporting"
          class="flex items-center gap-1 px-3 py-1.5 text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <i
            :class="
              exporting ? 'ri-loader-4-line animate-spin' : 'ri-download-line'
            "
          ></i>
          <span class="hidden sm:inline">Export</span>
        </button>
        <div
          v-if="showExportMenu"
          class="absolute right-0 top-full mt-1 w-44 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg overflow-hidden z-30"
          @mouseleave="closeExportMenu"
        >
          <button
            @click="handleExport('pdf')"
            class="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
          >
            <i class="ri-file-pdf-2-line text-red-500"></i> Export PDF
          </button>
          <button
            @click="handleExport('excel')"
            class="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
          >
            <i class="ri-file-excel-2-line text-green-500"></i> Export Excel
          </button>
          <button
            @click="handleExport('word')"
            class="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
          >
            <i class="ri-file-word-2-line text-blue-500"></i> Export Word
          </button>
        </div>
      </div>

      <!-- Theme toggle -->
      <button
        @click="themeStore.toggleDarkMode()"
        class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
      >
        <i
          :class="[
            themeStore.isDark ? 'ri-sun-line' : 'ri-moon-line',
            'text-lg text-gray-700 dark:text-gray-300',
          ]"
        ></i>
      </button>
    </div>
  </header>
</template>
