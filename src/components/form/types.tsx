import type { VNode } from 'vue'

// 定义表单状态的类型
export interface FormState {
  keyword?: string
  category?: string
  createTime?: string | Date
  status?: boolean
  description?: string
}

export interface FormOption {
  type?: string
  value: any
  key?: string
  label?: string
  prop?: string
  render?: (formState: FormState) => VNode | JSX.Element
  slot?: string
}

export type FormOptions = FormOption[]

export interface ProFormProps {
  options: FormOptions
  model?: Record<string, any>
}
