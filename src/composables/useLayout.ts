import { ref } from "vue";

// Module-level singleton so all composable callers share the same state
const showSidebar = ref(false);

export function useLayout() {
  function toggleSidebar() {
    showSidebar.value = !showSidebar.value;
  }

  function closeSidebar() {
    showSidebar.value = false;
  }

  return { showSidebar, toggleSidebar, closeSidebar };
}
