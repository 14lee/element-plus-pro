import type { ElTable } from 'element-plus'
import type { TemplateRef } from 'vue'
import { ref } from 'vue'

export function useTable(tableRef: TemplateRef<InstanceType<typeof ElTable>>) {
  const tableData = ref([])

  function clearSelection() {
    tableRef.value?.clearSelection()
  }

  return {
    tableData,
    clearSelection,
  }
}
