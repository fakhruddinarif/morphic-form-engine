import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useThemeStore = defineStore(
  "theme",
  () => {
    const isDark = ref(false);

    const applyTheme = () => {
      const html = document.documentElement;
      if (isDark.value) {
        html.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        html.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    };

    const toggleDarkMode = () => {
      isDark.value = !isDark.value;
      applyTheme();
    };

    const setDarkMode = (value: boolean) => {
      isDark.value = value;
      applyTheme();
    };

    const initializeTheme = () => {
      // Load dari localStorage
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark") {
        isDark.value = true;
      } else {
        isDark.value = false;
      }
      // Apply tema
      applyTheme();
    };

    // Watch untuk auto-apply ketika isDark berubah
    watch(isDark, () => {
      applyTheme();
    });

    return {
      isDark,
      toggleDarkMode,
      setDarkMode,
      applyTheme,
      initializeTheme,
    };
  },
  {
    persist: true,
  },
);
