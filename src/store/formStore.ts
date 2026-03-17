import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { FormElement } from "@/models/types";
import type { ElementType } from "@/models/types";
import { createDefaultElement } from "@/models/defaults";
import { uid } from "@/utils/uid";

export const useFormStore = defineStore(
  "form",
  () => {
    const fields = ref<FormElement[]>([]);
    const selectedId = ref<string | null>(null);

    const selectedField = computed<FormElement | null>(() => {
      if (!selectedId.value) return null;
      return findElementById(fields.value, selectedId.value);
    });

    // ── Recursive helpers ──

    function findElementById(
      elements: FormElement[],
      id: string,
    ): FormElement | null {
      for (const el of elements) {
        if (el.id === id) return el;
        if (el.type === "section") {
          const found = findElementById(el.children, id);
          if (found) return found;
        }
        if (el.type === "columns") {
          for (const col of el.columns) {
            const found = findElementById(col.children, id);
            if (found) return found;
          }
        }
      }
      return null;
    }

    function findParentArray(
      elements: FormElement[],
      id: string,
    ): FormElement[] | null {
      for (const el of elements) {
        if (el.id === id) return elements;
        if (el.type === "section") {
          const found = findParentArray(el.children, id);
          if (found) return found;
        }
        if (el.type === "columns") {
          for (const col of el.columns) {
            const found = findParentArray(col.children, id);
            if (found) return found;
          }
        }
      }
      return null;
    }

    function deepCloneWithNewIds(el: FormElement): FormElement {
      const clone = JSON.parse(JSON.stringify(el)) as FormElement;
      reassignIds(clone);
      return clone;
    }

    function reassignIds(el: FormElement) {
      el.id = uid();
      if (el.type === "section") {
        el.children.forEach(reassignIds);
      }
      if (el.type === "columns") {
        el.columns.forEach((col) => {
          col.id = uid();
          col.children.forEach(reassignIds);
        });
      }
    }

    // ── Actions ──

    function addElement(type: ElementType, index?: number) {
      const element = createDefaultElement(type);
      if (index !== undefined) {
        fields.value.splice(index, 0, element);
      } else {
        fields.value.push(element);
      }
      selectedId.value = element.id;
    }

    function removeElement(id: string) {
      const parent = findParentArray(fields.value, id);
      if (parent) {
        const idx = parent.findIndex((el) => el.id === id);
        if (idx !== -1) parent.splice(idx, 1);
      }
      if (selectedId.value === id) selectedId.value = null;
    }

    function duplicateElement(id: string) {
      const parent = findParentArray(fields.value, id);
      const el = findElementById(fields.value, id);
      if (parent && el) {
        const idx = parent.findIndex((e) => e.id === id);
        const clone = deepCloneWithNewIds(el);
        parent.splice(idx + 1, 0, clone);
        selectedId.value = clone.id;
      }
    }

    function updateElement(id: string, updates: Record<string, unknown>) {
      const el = findElementById(fields.value, id);
      if (el) {
        Object.assign(el, updates);
      }
    }

    function selectElement(id: string | null) {
      selectedId.value = id;
    }

    function clearForm() {
      fields.value = [];
      selectedId.value = null;
    }

    return {
      fields,
      selectedId,
      selectedField,
      addElement,
      removeElement,
      duplicateElement,
      updateElement,
      selectElement,
      clearForm,
      findElementById,
    };
  },
  {
    persist: {
      storage: sessionStorage,
    },
  },
);
