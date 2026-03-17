<script setup lang="ts">
import { onMounted } from "vue";
import { useThemeStore } from "@/store/themeStore";
import AppHeader from "@/components/shared/AppHeader.vue";

const themeStore = useThemeStore();

onMounted(() => {
  themeStore.initializeTheme();
});
</script>

<template>
  <div
    class="h-screen flex flex-col font-sans antialiased text-gray-900 dark:text-gray-100 bg-gray-100 dark:bg-gray-900"
  >
    <AppHeader />
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
