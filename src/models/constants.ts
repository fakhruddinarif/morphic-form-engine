import { ElementType } from "./types";
import type { CatalogItem } from "./types";

export const basicElements: CatalogItem[] = [
  {
    type: ElementType.Heading,
    icon: "ri-heading",
    name: "Heading",
    group: "basic",
  },
  {
    type: ElementType.Text,
    icon: "ri-quote-text",
    name: "Text",
    group: "basic",
  },
  {
    type: ElementType.Image,
    icon: "ri-image-line",
    name: "Image",
    group: "basic",
  },
];

export const layoutElements: CatalogItem[] = [
  {
    type: ElementType.Section,
    icon: "ri-square-line",
    name: "Section",
    group: "layout",
  },
  {
    type: ElementType.Columns,
    icon: "ri-layout-column-line",
    name: "Columns",
    group: "layout",
  },
  {
    type: ElementType.Separator,
    icon: "ri-page-separator",
    name: "Separator",
    group: "layout",
  },
  {
    type: ElementType.PageBreak,
    icon: "ri-file-damage-line",
    name: "Page Break",
    group: "layout",
  },
];

export const formElements: CatalogItem[] = [
  {
    type: ElementType.InputText,
    icon: "ri-t-box-line",
    name: "Input Text",
    group: "form",
  },
  {
    type: ElementType.Textarea,
    icon: "ri-text-wrap",
    name: "Textarea",
    group: "form",
  },
  {
    type: ElementType.InputNumber,
    icon: "ri-numbers-line",
    name: "Number",
    group: "form",
  },
  {
    type: ElementType.InputEmail,
    icon: "ri-mail-line",
    name: "Email",
    group: "form",
  },
  {
    type: ElementType.InputPhone,
    icon: "ri-phone-line",
    name: "Phone",
    group: "form",
  },
  {
    type: ElementType.Dropdown,
    icon: "ri-list-select",
    name: "Dropdown",
    group: "form",
  },
  {
    type: ElementType.SingleSelect,
    icon: "ri-list-check",
    name: "Single Select",
    group: "form",
  },
  {
    type: ElementType.MultiSelect,
    icon: "ri-list-check-2",
    name: "Multi Select",
    group: "form",
  },
  {
    type: ElementType.DatePicker,
    icon: "ri-calendar-line",
    name: "Date Picker",
    group: "form",
  },
  {
    type: ElementType.DateTime,
    icon: "ri-calendar-event-line",
    name: "Date & Time",
    group: "form",
  },
];

export const allElements: CatalogItem[] = [
  ...basicElements,
  ...layoutElements,
  ...formElements,
];
