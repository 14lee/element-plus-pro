<script setup lang="ts">
import { ElPagination } from 'element-plus';
import { computed, h, useAttrs, type ExtractPropTypes } from 'vue';

defineOptions({
  inheritAttrs: false,
})

const defaultProps = {
  background: true,
  pageSize: 10,
  pageSizes: [10, 20, 30, 40, 50],
  layout: 'total, prev, pager, next, jumper',
} satisfies Partial<ExtractPropTypes<typeof ElPagination>>

const attrs = useAttrs();

const mergeAttrs = computed(() => {
  return {
    ...defaultProps,
    ...attrs,
  };
})

defineExpose({} as InstanceType<typeof ElPagination>);
</script>

<template>
  <component :is="h(ElPagination, {...mergeAttrs })"></component>
</template>
