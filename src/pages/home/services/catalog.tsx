import type { FormOption } from '@dbase-core/ui'
import { Search } from '@element-plus/icons-vue'
import { ElSelect } from 'element-plus'
import { ref } from 'vue'

type AllGlobalComponents = import('vue').GlobalComponents

export function useCatalogService() {
  const treeData = [
    {
      label: '1',
      id: '1',
      children: [
        { label: '1-1', id: '1-1' },
        { label: '1-2', id: '1-2' },
      ],
    },
  ]

  const form = ref({
    keyword: '',
    status: 1,
    createTime: '',
  })

  const formOptions: FormOption<AllGlobalComponents>[] = [
    {
      label: '关键字',
      key: 'keyword',
      type: 'ElInput',
      componentProps: {
        prefixIcon: Search,
        placeholder: '请输入关键字',
        clearable: true,
      },
      gridItemProps: {
        span: 2,
      },
    },
    {
      label: '状态',
      key: 'status',
      render: (readOnly: boolean) => {
        if (readOnly) {
          return <span>{form.value.status === 1 ? '启用' : '禁用'}</span>
        }
        return (
          <ElSelect
            clearable
            options={[
              { label: '启用', value: 1 },
              { label: '禁用', value: 0 },
            ]}
            v-model={form.value.status}
          >
          </ElSelect>
        )
      },
    },
    {
      label: '创建时间',
      key: 'createTime',
      type: 'ElDatePicker',
      componentProps: {
        type: 'date',
        placeholder: '请选择创建时间',
        clearable: true,
        style: {
          width: '100%',
        },
      },
    },
  ]

  function handleSearch() {}

  return {
    form,
    treeData,
    formOptions,
    handleSearch,
  }
}
