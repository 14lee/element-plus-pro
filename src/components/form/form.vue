<script setup lang="tsx">
import { computed, getCurrentInstance, reactive, ref, useAttrs, useSlots, watchEffect } from 'vue'
import type { ProFormProps, FormOption } from './types'
import { ElForm, ElFormItem } from 'element-plus';
import { NGrid, NGi } from 'naive-ui';
import type { FormProps } from 'element-plus';
import { camelCase } from 'es-toolkit/string';

defineOptions({
  name: 'ProForm',
})

const vm = getCurrentInstance();

const slots = useSlots();
const attrs = useAttrs();

const defaultProps = {
  size: 'default',
  labelSuffix: ':',
  labelWidth: '100px',
  labelPosition: 'left',
} satisfies Partial<FormProps>

const mergeAttrs = computed(() => {
  let newAttrs = {};
  for (let attr in attrs) {
    Reflect.set(newAttrs, isObject(attr) ? attr : camelCase(attr), attrs[attr])
  }
  const merge = {
    ...defaultProps,
    ...newAttrs,
  }
  return merge;
})

const { options = [], model = {} } = defineProps<ProFormProps>();

const formState = reactive({})

watchEffect(() => {
  Object.assign(formState, model);
})

function expose(e: any) {
  if (vm) {
    vm.exposed = e;
  }
}

function isObject(value: any) {
  return Object.prototype.toString.call(value) === '[object Object]';
}

const ProForm = () => {
  return (
    <ElForm {...mergeAttrs.value} model={formState} ref={expose}>
      <NGrid x-gap={20} cols={'1 600:2 900:3'} y-gap={20}>
        {
          options.map((option: FormOption) => {
            return option?.slot ?
              <NGi key={option.slot}>
                {slots[option.slot] && slots[option.slot]!()}
              </NGi> :
              <NGi>
                <ElFormItem prop={option.prop} label={option.label}>
                  {option.render?.(formState)}
                </ElFormItem>
              </NGi>
          })
        }
        {
          slots['operate'] && slots['operate']!()
        }
      </NGrid>
    </ElForm>
  )
}

defineExpose({} as InstanceType<typeof ElForm>);
</script>

<template>
  <ProForm></ProForm>
</template>
