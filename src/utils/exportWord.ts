import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  PageBreak as DocxPageBreak,
} from "docx";
import type { FormElement } from "@/models/types";

const headingLevelMap: Record<
  string,
  (typeof HeadingLevel)[keyof typeof HeadingLevel]
> = {
  h1: HeadingLevel.HEADING_1,
  h2: HeadingLevel.HEADING_2,
  h3: HeadingLevel.HEADING_3,
  h4: HeadingLevel.HEADING_4,
  h5: HeadingLevel.HEADING_5,
  h6: HeadingLevel.HEADING_6,
};

const alignMap: Record<
  string,
  (typeof AlignmentType)[keyof typeof AlignmentType]
> = {
  left: AlignmentType.LEFT,
  center: AlignmentType.CENTER,
  right: AlignmentType.RIGHT,
};

export async function exportToWord(fields: FormElement[], title = "Form") {
  const children: (Paragraph | Table)[] = [];

  function processElement(el: FormElement) {
    switch (el.type) {
      case "heading":
        children.push(
          new Paragraph({
            heading: headingLevelMap[el.level] || HeadingLevel.HEADING_2,
            alignment: alignMap[el.textAlign] || AlignmentType.LEFT,
            children: [new TextRun({ text: el.text, bold: true })],
          }),
        );
        break;

      case "text":
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: el.content,
                size:
                  el.fontSize === "sm" ? 18 : el.fontSize === "lg" ? 26 : 22,
              }),
            ],
          }),
        );
        break;

      case "image":
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `[Image: ${el.altText || el.url || "No URL"}]`,
                italics: true,
                color: "888888",
              }),
            ],
          }),
        );
        break;

      case "section": {
        if (el.title) {
          children.push(
            new Paragraph({
              heading: HeadingLevel.HEADING_3,
              children: [new TextRun({ text: el.title, bold: true })],
            }),
          );
        }
        if (el.description) {
          children.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: el.description,
                  color: "666666",
                  size: 20,
                }),
              ],
            }),
          );
        }
        for (const child of el.children) {
          processElement(child);
        }
        children.push(new Paragraph({ children: [] }));
        break;
      }

      case "columns": {
        const colCount = el.columns.length;
        const colSize = Math.floor(9000 / colCount);
        const cells = el.columns.map((col) => {
          const cellParagraphs: Paragraph[] = [];
          for (const child of col.children) {
            cellParagraphs.push(...buildParagraphs(child));
          }
          if (cellParagraphs.length === 0) {
            cellParagraphs.push(new Paragraph({ children: [] }));
          }
          return new TableCell({
            children: cellParagraphs,
            width: { size: colSize, type: WidthType.DXA },
            borders: {
              top: { style: BorderStyle.NONE, size: 0 },
              bottom: { style: BorderStyle.NONE, size: 0 },
              left: { style: BorderStyle.NONE, size: 0 },
              right: { style: BorderStyle.NONE, size: 0 },
            },
          });
        });
        children.push(
          new Table({
            rows: [new TableRow({ children: cells })],
            width: { size: 100, type: WidthType.PERCENTAGE },
          }),
        );
        break;
      }

      case "separator":
        if (el.variant === "line") {
          children.push(
            new Paragraph({
              border: {
                bottom: {
                  style: BorderStyle.SINGLE,
                  size: el.thickness * 2,
                  color: "CCCCCC",
                },
              },
              children: [],
            }),
          );
        } else {
          children.push(
            new Paragraph({
              children: [],
              spacing: { after: el.thickness * 200 },
            }),
          );
        }
        break;

      case "pageBreak":
        children.push(new Paragraph({ children: [new DocxPageBreak()] }));
        break;

      default: {
        const f = el as any;
        const labelRuns: TextRun[] = [
          new TextRun({ text: f.label, bold: true, size: 22 }),
        ];
        if (f.required) {
          labelRuns.push(
            new TextRun({ text: " *", bold: true, color: "FF0000", size: 22 }),
          );
        }
        children.push(new Paragraph({ children: labelRuns }));

        if (
          f.defaultValue !== undefined &&
          f.defaultValue !== "" &&
          f.defaultValue !== null
        ) {
          const val = Array.isArray(f.defaultValue)
            ? f.defaultValue.join(", ")
            : String(f.defaultValue);
          children.push(
            new Paragraph({
              children: [new TextRun({ text: val, color: "444444", size: 20 })],
              border: {
                bottom: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
              },
            }),
          );
        } else {
          children.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: "_______________________________________________",
                  color: "CCCCCC",
                  size: 20,
                }),
              ],
            }),
          );
        }

        if (f.options && Array.isArray(f.options)) {
          for (const opt of f.options) {
            const marker = el.type === "multiSelect" ? "[ ]" : "( )";
            children.push(
              new Paragraph({
                children: [
                  new TextRun({ text: `  ${marker} ${opt.label}`, size: 20 }),
                ],
              }),
            );
          }
        }

        if (f.helpText) {
          children.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: f.helpText,
                  italics: true,
                  color: "999999",
                  size: 18,
                }),
              ],
            }),
          );
        }

        children.push(new Paragraph({ children: [], spacing: { after: 100 } }));
        break;
      }
    }
  }

  function buildParagraphs(el: FormElement): Paragraph[] {
    const savedChildren = children.length;

    processElement(el);

    const added = children.splice(savedChildren);
    return added.filter((item): item is Paragraph => item instanceof Paragraph);
  }

  for (const field of fields) {
    processElement(field);
  }

  const doc = new Document({
    sections: [{ children }],
  });

  const blob = await Packer.toBlob(doc);
  downloadBlob(blob, `${title}.docx`);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
