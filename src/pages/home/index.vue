<script setup lang="tsx">
import { DbTable, DbTree } from '@dbase-core/ui'
import { Plus } from '@element-plus/icons-vue'
import { ref, useTemplateRef } from 'vue'
import { useCatalogService } from './services/catalog'
import { useTableService } from './services/table'

const searchValue = ref('')

const tableRef = useTemplateRef('tableRef')

const showCheckbox = ref(true)

const { treeData, form, formOptions, handleSearch } = useCatalogService()
const { commonAttrs, tableData, columns } = useTableService(tableRef)
</script>

<template>
  <el-container class="h-full">
    <el-aside class="border-r border-gray-300 p-2" style="width: 240px;">
      <DbTree.Root>
        <DbTree.Operate>
          <DbTree.Input v-model="searchValue" />
          <DbTree.Button />
        </DbTree.Operate>
        <DbTree.Tree :data="treeData" />
      </DbTree.Root>
    </el-aside>
    <el-main class="p-0!">
      <DbTable.Root v-bind="commonAttrs">
        <DbTable.Form
          :grid-props="{
            cols: 4,
          }" :model="form" :form-options="formOptions" @search="handleSearch"
        />
        <DbTable.Content>
          <DbTable.Toolbar refresh>
            <template #prepend>
              <el-button type="primary" :icon="Plus" @click="showCheckbox = !showCheckbox">
                新增
              </el-button>
            </template>
          </DbTable.Toolbar>
          <DbTable.Toggle>
            <el-link underline="never" type="primary">
              123
            </el-link>
            <el-link underline="never" type="primary">
              456
            </el-link>
          </DbTable.Toggle>
          <DbTable.Table ref="tableRef" :show-checkbox="showCheckbox" :data="tableData" :columns="columns" />
          <DbTable.Pagination />
        </DbTable.Content>
      </DbTable.Root>
    </el-main>
  </el-container>
</template>
