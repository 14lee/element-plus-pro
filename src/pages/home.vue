<script setup lang="ts">
import { Pro } from '../components/ProTable';
import { onMounted, useTemplateRef } from 'vue';
import { useTable } from '../components/ProTable/use-table';

const tableRef = useTemplateRef('table');

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
]

const {
  clearSelection,
} = useTable(tableRef)

function handleChange(_: any) { }

onMounted(() => {
  debugger;
  tableRef.value?.clearSelection();
})
</script>

<template>
  <div class="p-4">
    <div class="mb-2">
      <el-button @click="clearSelection">清除</el-button>
      <el-button>
        <RouterLink to="form">
          from router
        </RouterLink>
      </el-button>
    </div>
    <Pro.Root>
      <Pro.Table ref="table" :data="tableData" highlight-current-row @cell-click="">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="date" label="Date" width="180" />
        <el-table-column prop="name" label="Name" width="180" />
        <el-table-column prop="address" label="Address" />
      </Pro.Table>
      <Pro.Pagination :total="50" @change="handleChange"></Pro.Pagination>
    </Pro.Root>
  </div>
</template>

<style scoped></style>
