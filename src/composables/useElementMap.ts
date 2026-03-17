import { defineAsyncComponent, type Component } from "vue";
import { ElementType } from "@/models/types";

const elementComponentMap: Record<ElementType, Component> = {
  [ElementType.Heading]: defineAsyncComponent(
    () => import("@/components/elements/ElementHeading.vue"),
  ),
  [ElementType.Text]: defineAsyncComponent(
    () => import("@/components/elements/ElementText.vue"),
  ),
  [ElementType.Image]: defineAsyncComponent(
    () => import("@/components/elements/ElementImage.vue"),
  ),
  [ElementType.Section]: defineAsyncComponent(
    () => import("@/components/elements/ElementSection.vue"),
  ),
  [ElementType.Columns]: defineAsyncComponent(
    () => import("@/components/elements/ElementColumns.vue"),
  ),
  [ElementType.Separator]: defineAsyncComponent(
    () => import("@/components/elements/ElementSeparator.vue"),
  ),
  [ElementType.PageBreak]: defineAsyncComponent(
    () => import("@/components/elements/ElementPageBreak.vue"),
  ),
  [ElementType.InputText]: defineAsyncComponent(
    () => import("@/components/elements/ElementInputText.vue"),
  ),
  [ElementType.Textarea]: defineAsyncComponent(
    () => import("@/components/elements/ElementTextarea.vue"),
  ),
  [ElementType.InputNumber]: defineAsyncComponent(
    () => import("@/components/elements/ElementInputNumber.vue"),
  ),
  [ElementType.InputEmail]: defineAsyncComponent(
    () => import("@/components/elements/ElementInputEmail.vue"),
  ),
  [ElementType.InputPhone]: defineAsyncComponent(
    () => import("@/components/elements/ElementInputPhone.vue"),
  ),
  [ElementType.Dropdown]: defineAsyncComponent(
    () => import("@/components/elements/ElementDropdown.vue"),
  ),
  [ElementType.SingleSelect]: defineAsyncComponent(
    () => import("@/components/elements/ElementSingleSelect.vue"),
  ),
  [ElementType.MultiSelect]: defineAsyncComponent(
    () => import("@/components/elements/ElementMultiSelect.vue"),
  ),
  [ElementType.DatePicker]: defineAsyncComponent(
    () => import("@/components/elements/ElementDatePicker.vue"),
  ),
  [ElementType.DateTime]: defineAsyncComponent(
    () => import("@/components/elements/ElementDateTime.vue"),
  ),
};

export function useElementMap() {
  function mapTypeToComponent(type: ElementType): Component {
    return elementComponentMap[type];
  }

  return { mapTypeToComponent };
}
