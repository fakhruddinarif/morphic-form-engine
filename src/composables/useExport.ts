import { ref } from "vue";
import { useFormStore } from "@/store/formStore";
import { exportToPdf } from "@/utils/exportPdf";
import { exportToExcel } from "@/utils/exportExcel";
import { exportToWord } from "@/utils/exportWord";

export function useExport() {
  const exporting = ref(false);
  const formStore = useFormStore();

  async function toPdf() {
    exporting.value = true;
    try {
      exportToPdf(formStore.fields);
    } finally {
      exporting.value = false;
    }
  }

  async function toExcel() {
    exporting.value = true;
    try {
      await exportToExcel(formStore.fields);
    } finally {
      exporting.value = false;
    }
  }

  async function toWord() {
    exporting.value = true;
    try {
      await exportToWord(formStore.fields);
    } finally {
      exporting.value = false;
    }
  }

  return { exporting, toPdf, toExcel, toWord };
}
