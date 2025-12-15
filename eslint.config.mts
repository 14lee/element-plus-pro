import antfu from '@antfu/eslint-config'

export default antfu({
  type: 'lib',
  vue: true,
  typescript: true,
  stylistic: true,
}, {
  name: 'js',
  rules: {
    'no-console': 'off',
  },
}, {
  name: 'ts',
  rules: {
    'ts/explicit-function-return-type': 'off',
  },
})
