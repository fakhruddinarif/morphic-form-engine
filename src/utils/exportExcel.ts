import ExcelJS from "exceljs";
import type { FormElement } from "@/models/types";

export async function exportToExcel(fields: FormElement[], title = "Form") {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Morphic Form Engine";

  const sheet = workbook.addWorksheet("Form Definition");

  // Header row
  const headerRow = sheet.addRow([
    "Label",
    "Type",
    "Required",
    "Default Value",
    "Validation",
    "Options",
  ]);
  headerRow.font = { bold: true, size: 11 };
  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF4472C4" },
  };
  headerRow.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
  headerRow.alignment = { vertical: "middle", horizontal: "center" };

  function processElement(el: FormElement, indent = 0) {
    const prefix = indent > 0 ? "  ".repeat(indent) : "";

    switch (el.type) {
      case "heading":
        sheet.addRow([
          `${prefix}${el.text}`,
          "Heading",
          "",
          "",
          `Level: ${el.level}, Align: ${el.textAlign}`,
        ]);
        break;
      case "text":
        sheet.addRow([
          `${prefix}${el.content.substring(0, 50)}${el.content.length > 50 ? "..." : ""}`,
          "Text",
          "",
          "",
          `Size: ${el.fontSize}`,
        ]);
        break;
      case "image":
        sheet.addRow([
          `${prefix}${el.altText || "Image"}`,
          "Image",
          "",
          el.url,
          `Width: ${el.width}`,
        ]);
        break;
      case "section": {
        const row = sheet.addRow([
          `${prefix}[Section] ${el.title}`,
          "Section",
          "",
          "",
          el.description,
        ]);
        row.font = { bold: true };
        for (const child of el.children) processElement(child, indent + 1);
        break;
      }
      case "columns": {
        const row = sheet.addRow([
          `${prefix}[Columns: ${el.columns.length}]`,
          "Columns",
          "",
          "",
          `Gap: ${el.gap}px`,
        ]);
        row.font = { bold: true };
        el.columns.forEach((col, i) => {
          if (col.children.length) {
            sheet.addRow([`${prefix}  Column ${i + 1}`, "", "", "", ""]);
            for (const child of col.children) processElement(child, indent + 2);
          }
        });
        break;
      }
      case "separator":
        sheet.addRow([
          `${prefix}--- Separator ---`,
          "Separator",
          "",
          "",
          `${el.variant}, thickness: ${el.thickness}`,
        ]);
        break;
      case "pageBreak":
        sheet.addRow([`${prefix}=== Page Break ===`, "Page Break"]);
        break;
      default: {
        const f = el as any;
        const validation: string[] = [];
        if (f.min !== null && f.min !== undefined)
          validation.push(`Min: ${f.min}`);
        if (f.max !== null && f.max !== undefined)
          validation.push(`Max: ${f.max}`);
        if (f.regex) validation.push(`Regex: ${f.regex}`);
        if (f.minDate) validation.push(`After: ${f.minDate}`);
        if (f.maxDate) validation.push(`Before: ${f.maxDate}`);

        const defaultVal = Array.isArray(f.defaultValue)
          ? f.defaultValue.join(", ")
          : f.defaultValue !== null && f.defaultValue !== undefined
            ? String(f.defaultValue)
            : "";

        const options = f.options
          ? f.options.map((o: any) => o.label).join(", ")
          : "";

        sheet.addRow([
          `${prefix}${f.label}`,
          el.type,
          f.required ? "Yes" : "No",
          defaultVal,
          validation.join("; "),
          options,
        ]);
        break;
      }
    }
  }

  for (const field of fields) {
    processElement(field);
  }

  // Auto-width
  sheet.columns.forEach((col) => {
    col.width = 25;
  });

  // Borders on data range
  sheet.eachRow((row) => {
    row.eachCell((cell) => {
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  });

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  downloadBlob(blob, `${title}.xlsx`);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
