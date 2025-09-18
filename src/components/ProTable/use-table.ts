import type { ElTable } from "element-plus";
import { ref } from "vue"
import type { TemplateRef } from 'vue';

export function useTable(tableRef: TemplateRef<InstanceType<typeof ElTable>>) {
  const tableData = ref([]);

  function clearSelection() {
    tableRef.value?.clearSelection();
  }

  return {
    tableData,
    clearSelection
  }
}
