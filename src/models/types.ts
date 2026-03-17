// ── Element Types ──

export const ElementType = {
  Heading: "heading",
  Text: "text",
  Image: "image",
  Section: "section",
  Columns: "columns",
  Separator: "separator",
  PageBreak: "pageBreak",
  InputText: "inputText",
  Textarea: "textarea",
  InputNumber: "inputNumber",
  InputEmail: "inputEmail",
  InputPhone: "inputPhone",
  Dropdown: "dropdown",
  SingleSelect: "singleSelect",
  MultiSelect: "multiSelect",
  DatePicker: "datePicker",
  DateTime: "dateTime",
} as const;

export type ElementType = (typeof ElementType)[keyof typeof ElementType];

export type TextAlign = "left" | "center" | "right";
export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type FontSize = "sm" | "base" | "lg";
export type ImageWidth = "auto" | "full";
export type SeparatorVariant = "line" | "spacer";

// ── Option for Dropdown / Select ──

export interface SelectOption {
  label: string;
  value: string;
}

// ── Base Element ──

export interface BaseElement {
  id: string;
  type: ElementType;
}

// ── Basic Elements ──

export interface HeadingElement extends BaseElement {
  type: typeof ElementType.Heading;
  text: string;
  level: HeadingLevel;
  textAlign: TextAlign;
}

export interface TextElement extends BaseElement {
  type: typeof ElementType.Text;
  content: string;
  fontSize: FontSize;
}

export interface ImageElement extends BaseElement {
  type: typeof ElementType.Image;
  url: string;
  altText: string;
  width: ImageWidth;
}

// ── Layout Elements ──

export interface SectionElement extends BaseElement {
  type: typeof ElementType.Section;
  title: string;
  description: string;
  showBorder: boolean;
  children: FormElement[];
}

export interface ColumnSlot {
  id: string;
  children: FormElement[];
}

export interface ColumnsElement extends BaseElement {
  type: typeof ElementType.Columns;
  columns: ColumnSlot[];
  gap: number;
  stackOnMobile: boolean;
}

export interface SeparatorElement extends BaseElement {
  type: typeof ElementType.Separator;
  variant: SeparatorVariant;
  thickness: number;
}

export interface PageBreakElement extends BaseElement {
  type: typeof ElementType.PageBreak;
}

// ── Form Field Base ──

export interface FormFieldBase extends BaseElement {
  label: string;
  placeholder: string;
  helpText: string;
  name: string;
  required: boolean;
}

// ── Form Elements ──

export interface InputTextElement extends FormFieldBase {
  type: typeof ElementType.InputText;
  defaultValue: string;
  min: number | null;
  max: number | null;
  regex: string;
}

export interface TextareaElement extends FormFieldBase {
  type: typeof ElementType.Textarea;
  defaultValue: string;
  min: number | null;
  max: number | null;
  regex: string;
}

export interface InputNumberElement extends FormFieldBase {
  type: typeof ElementType.InputNumber;
  defaultValue: number | null;
  min: number | null;
  max: number | null;
}

export interface InputEmailElement extends FormFieldBase {
  type: typeof ElementType.InputEmail;
  defaultValue: string;
  regex: string;
}

export interface InputPhoneElement extends FormFieldBase {
  type: typeof ElementType.InputPhone;
  defaultValue: string;
  regex: string;
}

export interface DropdownElement extends FormFieldBase {
  type: typeof ElementType.Dropdown;
  defaultValue: string;
  options: SelectOption[];
}

export interface SingleSelectElement extends FormFieldBase {
  type: typeof ElementType.SingleSelect;
  defaultValue: string;
  options: SelectOption[];
}

export interface MultiSelectElement extends FormFieldBase {
  type: typeof ElementType.MultiSelect;
  defaultValue: string[];
  options: SelectOption[];
}

export interface DatePickerElement extends FormFieldBase {
  type: typeof ElementType.DatePicker;
  defaultValue: string;
  format: string;
  minDate: string;
  maxDate: string;
}

export interface DateTimeElement extends FormFieldBase {
  type: typeof ElementType.DateTime;
  defaultValue: string;
  format: string;
  minDate: string;
  maxDate: string;
}

// ── Discriminated Union ──

export type FormElement =
  | HeadingElement
  | TextElement
  | ImageElement
  | SectionElement
  | ColumnsElement
  | SeparatorElement
  | PageBreakElement
  | InputTextElement
  | TextareaElement
  | InputNumberElement
  | InputEmailElement
  | InputPhoneElement
  | DropdownElement
  | SingleSelectElement
  | MultiSelectElement
  | DatePickerElement
  | DateTimeElement;

// ── Catalog Item ──

export interface CatalogItem {
  type: ElementType;
  icon: string;
  name: string;
  group: "basic" | "layout" | "form";
}
