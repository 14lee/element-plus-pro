<script setup lang="ts">
import { ElTable } from 'element-plus';
import type { TableProps } from 'element-plus';
import { h, getCurrentInstance, useAttrs, computed } from 'vue';

const vm = getCurrentInstance();

const defaultProps = {
  border: true,
  stripe: true,
} satisfies Partial<TableProps<any>>

const mergeAttrs = computed(() => {
  return {
    ...defaultProps,
    ...useAttrs(),
  };
})

function tableExpose(exposed: any) {
  if (vm) {
    vm.exposed = exposed;
  }
};

defineExpose({} as InstanceType<typeof ElTable>);
</script>

<template>
  <component :is="h(ElTable, { ...mergeAttrs, ref: tableExpose }, $slots)" />
</template>
