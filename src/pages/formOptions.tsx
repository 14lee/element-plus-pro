import { ref } from 'vue';
import type { FormOptions, FormState } from '../components/form/types'
import { ElInput, ElSelect, ElOption, ElDatePicker, ElSwitch } from 'element-plus'

function handleSelectChange(e: Event | string) {
  debugger;
}

export const formOptions: FormOptions = [
  {
    type: 'input',
    value: '',
    key: 'keyword',
    prop: 'keyword',
    label: '海拉克斯大家能否',
    render: (formState: FormState) => {
      return <ElInput disabled v-model={formState.keyword} placeholder="请输入关键字"></ElInput>
    }
  },
  // {
  //   type: 'select',
  //   value: '',
  //   key: 'category',
  //   prop: 'category',
  //   label: '海拉克斯大家能否',
  //   render: (formState: FormState) => {
  //     return (
  //       <ElSelect v-model={formState.category} placeholder="请选择分类" onChange={handleSelectChange}>
  //         <ElOption label="分类一" value="1" />
  //         <ElOption label="分类二" value="2" />
  //         <ElOption label="分类三" value="3" />
  //       </ElSelect>
  //     )
  //   }
  // },
  // {
  //   type: 'date',
  //   value: '',
  //   key: 'createTime',
  //   prop: 'createTime',
  //   label: '海拉克斯大家能否',
  //   render: (formState: FormState) => {
  //     return <ElDatePicker v-model={formState.createTime} type="date" placeholder="选择日期" />
  //   }
  // },
  // {
  //   type: 'switch',
  //   value: true,
  //   key: 'status',
  //   prop: 'status',
  //   label: '海拉克斯大家能否',
  //   render: (formState: FormState) => {
  //     return <ElSwitch v-model={formState.status} />
  //   }
  // },
  {
    key: 'customSlot',
    value: '',
    slot: 'customSlot',
  },
  {
    type: 'textarea',
    value: '',
    key: 'description',
    prop: 'description',
    label: '海拉克斯大家能否',
    render: (formState: FormState) => {
      return (
        <ElInput
          v-model={formState.description}
          type="textarea"
          placeholder="请输入描述"
          rows={3}
        />
      )
    }
  },
]

export const rules = ref({
  description: [{ required: true, message: '请输入自定义插槽内容', trigger: 'blur' }],
})
