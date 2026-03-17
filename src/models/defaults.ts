import { uid } from "@/utils/uid";
import { ElementType } from "./types";
import type { FormElement, ColumnSlot } from "./types";

export function createDefaultElement(type: ElementType): FormElement {
  const id = uid();

  switch (type) {
    case ElementType.Heading:
      return { id, type, text: "Heading", level: "h2", textAlign: "left" };

    case ElementType.Text:
      return { id, type, content: "Enter your text here...", fontSize: "base" };

    case ElementType.Image:
      return { id, type, url: "", altText: "", width: "auto" };

    case ElementType.Section:
      return {
        id,
        type,
        title: "Section Title",
        description: "",
        showBorder: true,
        children: [],
      };

    case ElementType.Columns:
      return {
        id,
        type,
        columns: [
          { id: uid(), children: [] } as ColumnSlot,
          { id: uid(), children: [] } as ColumnSlot,
        ],
        gap: 16,
        stackOnMobile: true,
      };

    case ElementType.Separator:
      return { id, type, variant: "line", thickness: 1 };

    case ElementType.PageBreak:
      return { id, type };

    case ElementType.InputText:
      return {
        id,
        type,
        label: "Text Field",
        placeholder: "",
        helpText: "",
        name: `field_${id}`,
        defaultValue: "",
        required: false,
        min: null,
        max: null,
        regex: "",
      };

    case ElementType.Textarea:
      return {
        id,
        type,
        label: "Textarea",
        placeholder: "",
        helpText: "",
        name: `field_${id}`,
        defaultValue: "",
        required: false,
        min: null,
        max: null,
        regex: "",
      };

    case ElementType.InputNumber:
      return {
        id,
        type,
        label: "Number Field",
        placeholder: "",
        helpText: "",
        name: `field_${id}`,
        defaultValue: null,
        required: false,
        min: null,
        max: null,
      };

    case ElementType.InputEmail:
      return {
        id,
        type,
        label: "Email Field",
        placeholder: "email@example.com",
        helpText: "",
        name: `field_${id}`,
        defaultValue: "",
        required: false,
        regex: "",
      };

    case ElementType.InputPhone:
      return {
        id,
        type,
        label: "Phone Number",
        placeholder: "+62...",
        helpText: "",
        name: `field_${id}`,
        defaultValue: "",
        required: false,
        regex: "",
      };

    case ElementType.Dropdown:
      return {
        id,
        type,
        label: "Dropdown",
        placeholder: "Select an option",
        helpText: "",
        name: `field_${id}`,
        defaultValue: "",
        required: false,
        options: [{ label: "Option 1", value: "option_1" }],
      };

    case ElementType.SingleSelect:
      return {
        id,
        type,
        label: "Single Select",
        placeholder: "",
        helpText: "",
        name: `field_${id}`,
        defaultValue: "",
        required: false,
        options: [{ label: "Option 1", value: "option_1" }],
      };

    case ElementType.MultiSelect:
      return {
        id,
        type,
        label: "Multi Select",
        placeholder: "",
        helpText: "",
        name: `field_${id}`,
        defaultValue: [],
        required: false,
        options: [{ label: "Option 1", value: "option_1" }],
      };

    case ElementType.DatePicker:
      return {
        id,
        type,
        label: "Date Picker",
        placeholder: "",
        helpText: "",
        name: `field_${id}`,
        defaultValue: "",
        required: false,
        format: "YYYY-MM-DD",
        minDate: "",
        maxDate: "",
      };

    case ElementType.DateTime:
      return {
        id,
        type,
        label: "Date & Time",
        placeholder: "",
        helpText: "",
        name: `field_${id}`,
        defaultValue: "",
        required: false,
        format: "YYYY-MM-DD HH:mm",
        minDate: "",
        maxDate: "",
      };
  }
}
