import type { FormOption } from '@dbase-core/ui'

export const formOptions: FormOption[] = [
  {
    label: '关键字',
    key: 'keyword',
    type: 'ElSelect',
    componentProps: {
      props: {
        value: 'id',
      },
    },
  },
]
