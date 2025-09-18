import { ElInput, ElSwitch, type FormInstance, type FormRules, type ElForm } from 'element-plus'
import { reactive, useTemplateRef, type TemplateRef } from 'vue'
import type { FormOptions } from '../components/form/types'

export function useProForm() {
  async function submitForm(formEl: FormInstance | null) {
    if (!formEl) return;
    await formEl.validate((valid, fields) => {
      if (valid) {
        console.log('submit!')
      } else {
        console.log('error submit!', fields)
      }
    })
  }

  const resetForm = (formEl: FormInstance | null) => { formEl?.resetFields() }

  const clearValidate = (formEl: FormInstance | null) => { formEl?.clearValidate() }

  return {
    submitForm,
    resetForm,
    clearValidate,
  }
}

export function useForm() {
  interface RuleForm {
    keyword: string
    category: string
    createTime: string
    status: boolean
    description: string
  }

  const ruleFormRef = useTemplateRef<FormInstance>('ruleFormRef')

  const formValue = reactive<RuleForm>({
    keyword: '',
    category: '',
    createTime: '',
    status: false,
    description: '',
  })

  const rules = reactive<FormRules<RuleForm>>({
    description: [{ required: true, message: '请输入描述', trigger: 'blur' }],
  })

  const formOptions: FormOptions = [
    {
      prop: 'keyword',
      value: '',
      label: '关键字',
      render: (formState) => <ElInput v-model={formState.keyword} placeholder="请输入关键字"></ElInput>,
    },
    {
      prop: 'description',
      slot: 'description',
      value: '',
    },
    {
      prop: 'status',
      value: true,
      label: '状态',
      render: (formState) => <ElSwitch v-model={formState.status}></ElSwitch>,
    }
  ];

  const { submitForm, resetForm, clearValidate } = useProForm();

  return { ruleFormRef, formValue, rules, formOptions, submitForm, resetForm, clearValidate }
}
