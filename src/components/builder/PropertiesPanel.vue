<script setup lang="ts">
import { computed } from "vue";
import { useFormStore } from "@/store/formStore";
import { ElementType } from "@/models/types";
import PropHeading from "@/components/properties/PropHeading.vue";
import PropText from "@/components/properties/PropText.vue";
import PropImage from "@/components/properties/PropImage.vue";
import PropSection from "@/components/properties/PropSection.vue";
import PropColumns from "@/components/properties/PropColumns.vue";
import PropSeparator from "@/components/properties/PropSeparator.vue";
import PropPageBreak from "@/components/properties/PropPageBreak.vue";
import PropInputText from "@/components/properties/PropInputText.vue";
import PropTextarea from "@/components/properties/PropTextarea.vue";
import PropInputNumber from "@/components/properties/PropInputNumber.vue";
import PropInputEmail from "@/components/properties/PropInputEmail.vue";
import PropInputPhone from "@/components/properties/PropInputPhone.vue";
import PropDropdown from "@/components/properties/PropDropdown.vue";
import PropSingleSelect from "@/components/properties/PropSingleSelect.vue";
import PropMultiSelect from "@/components/properties/PropMultiSelect.vue";
import PropDatePicker from "@/components/properties/PropDatePicker.vue";
import PropDateTime from "@/components/properties/PropDateTime.vue";

const formStore = useFormStore();

const propertyComponentMap: Record<string, any> = {
  [ElementType.Heading]: PropHeading,
  [ElementType.Text]: PropText,
  [ElementType.Image]: PropImage,
  [ElementType.Section]: PropSection,
  [ElementType.Columns]: PropColumns,
  [ElementType.Separator]: PropSeparator,
  [ElementType.PageBreak]: PropPageBreak,
  [ElementType.InputText]: PropInputText,
  [ElementType.Textarea]: PropTextarea,
  [ElementType.InputNumber]: PropInputNumber,
  [ElementType.InputEmail]: PropInputEmail,
  [ElementType.InputPhone]: PropInputPhone,
  [ElementType.Dropdown]: PropDropdown,
  [ElementType.SingleSelect]: PropSingleSelect,
  [ElementType.MultiSelect]: PropMultiSelect,
  [ElementType.DatePicker]: PropDatePicker,
  [ElementType.DateTime]: PropDateTime,
};

const currentComponent = computed(() => {
  if (!formStore.selectedField) return null;
  return propertyComponentMap[formStore.selectedField.type] ?? null;
});

function onUpdate(updates: Record<string, unknown>) {
  if (formStore.selectedId) {
    formStore.updateElement(formStore.selectedId, updates);
  }
}
</script>

<template>
  <aside
    class="h-full overflow-y-auto border-l border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4"
  >
    <template v-if="formStore.selectedField && currentComponent">
      <div class="flex items-center justify-between mb-4">
        <h2
          class="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wide"
        >
          Properties
        </h2>
        <span
          class="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full font-medium"
        >
          {{ formStore.selectedField.type }}
        </span>
      </div>
      <component
        :is="currentComponent"
        :element="formStore.selectedField"
        @update="onUpdate"
      />
    </template>

    <div
      v-else
      class="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-500"
    >
      <i class="ri-settings-3-line text-4xl mb-2"></i>
      <p class="text-sm">Select a field to edit its properties</p>
    </div>
  </aside>
</template>
