import jsPDF from "jspdf";
import "jspdf-autotable";
import type { FormElement } from "@/models/types";

export function exportToPdf(fields: FormElement[], title = "Form") {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  function checkPageBreak(needed: number) {
    const pageHeight = doc.internal.pageSize.getHeight();
    if (y + needed > pageHeight - 20) {
      doc.addPage();
      y = 20;
    }
  }

  function renderElement(el: FormElement, x: number, width: number) {
    switch (el.type) {
      case "heading": {
        const sizes: Record<string, number> = {
          h1: 22,
          h2: 18,
          h3: 15,
          h4: 13,
          h5: 11,
          h6: 10,
        };
        const fontSize = sizes[el.level] || 14;
        checkPageBreak(fontSize + 4);
        doc.setFontSize(fontSize);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(30, 30, 30);
        const align =
          el.textAlign === "center"
            ? "center"
            : el.textAlign === "right"
              ? "right"
              : "left";
        const textX =
          align === "center"
            ? x + width / 2
            : align === "right"
              ? x + width
              : x;
        doc.text(el.text, textX, y, { align });
        y += fontSize * 0.5 + 4;
        break;
      }
      case "text": {
        const sizes: Record<string, number> = { sm: 9, base: 11, lg: 13 };
        const fontSize = sizes[el.fontSize] || 11;
        checkPageBreak(fontSize + 4);
        doc.setFontSize(fontSize);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(80, 80, 80);
        const lines = doc.splitTextToSize(el.content, width);
        doc.text(lines, x, y);
        y += lines.length * fontSize * 0.45 + 4;
        break;
      }
      case "image": {
        if (el.url) {
          checkPageBreak(40);
          try {
            const imgWidth = el.width === "full" ? width : Math.min(width, 80);
            doc.addImage(el.url, "JPEG", x, y, imgWidth, 30);
            y += 34;
          } catch {
            doc.setFontSize(9);
            doc.setTextColor(150, 150, 150);
            doc.text("[Image: " + (el.altText || el.url) + "]", x, y);
            y += 8;
          }
        }
        break;
      }
      case "section": {
        checkPageBreak(20);
        if (el.showBorder) {
          doc.setDrawColor(200, 200, 200);
          doc.setLineWidth(0.5);
        }
        const sectionStartY = y;
        if (el.title) {
          doc.setFontSize(13);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(30, 30, 30);
          doc.text(el.title, x + 4, y + 4);
          y += 10;
        }
        if (el.description) {
          doc.setFontSize(9);
          doc.setFont("helvetica", "normal");
          doc.setTextColor(120, 120, 120);
          doc.text(el.description, x + 4, y);
          y += 6;
        }
        for (const child of el.children) {
          renderElement(child, x + 4, width - 8);
        }
        if (el.showBorder) {
          doc.rect(x, sectionStartY - 4, width, y - sectionStartY + 8);
        }
        y += 4;
        break;
      }
      case "columns": {
        const colCount = el.columns.length;
        const colWidth = (width - (colCount - 1) * 4) / colCount;
        const savedY = y;
        let maxY = y;
        for (let i = 0; i < colCount; i++) {
          y = savedY;
          const colX = x + i * (colWidth + 4);
          for (const child of el.columns[i].children) {
            renderElement(child, colX, colWidth);
          }
          if (y > maxY) maxY = y;
        }
        y = maxY + 2;
        break;
      }
      case "separator": {
        checkPageBreak(8);
        if (el.variant === "line") {
          doc.setDrawColor(200, 200, 200);
          doc.setLineWidth(el.thickness * 0.3);
          doc.line(x, y, x + width, y);
          y += 4;
        } else {
          y += el.thickness * 4;
        }
        break;
      }
      case "pageBreak": {
        doc.addPage();
        y = 20;
        break;
      }
      default: {
        // Form fields
        const field = el as any;
        checkPageBreak(16);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(50, 50, 50);
        const label = field.label + (field.required ? " *" : "");
        doc.text(label, x, y);
        y += 5;

        doc.setFont("helvetica", "normal");
        doc.setDrawColor(180, 180, 180);
        doc.setLineWidth(0.3);
        doc.line(x, y + 4, x + width, y + 4);

        if (
          field.defaultValue !== undefined &&
          field.defaultValue !== "" &&
          field.defaultValue !== null
        ) {
          doc.setFontSize(10);
          doc.setTextColor(80, 80, 80);
          const val = Array.isArray(field.defaultValue)
            ? field.defaultValue.join(", ")
            : String(field.defaultValue);
          doc.text(val, x + 2, y + 2);
        }
        y += 10;

        if (field.helpText) {
          doc.setFontSize(8);
          doc.setTextColor(150, 150, 150);
          doc.text(field.helpText, x, y);
          y += 5;
        }

        // Render options for select fields
        if (field.options && Array.isArray(field.options)) {
          doc.setFontSize(9);
          doc.setTextColor(100, 100, 100);
          for (const opt of field.options) {
            checkPageBreak(6);
            const marker = el.type === "multiSelect" ? "[ ]" : "( )";
            doc.text(`${marker} ${opt.label}`, x + 4, y);
            y += 5;
          }
          y += 2;
        }
        break;
      }
    }
  }

  for (const field of fields) {
    renderElement(field, margin, contentWidth);
  }

  doc.save(`${title}.pdf`);
}
