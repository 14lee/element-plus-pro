<script setup lang="tsx">
import ProForm from '@/components/form/form.vue'
import { useForm } from '../composables/use-form';
import { ElButton } from 'element-plus';

const { ruleFormRef, formValue, formOptions, rules, submitForm, clearValidate } = useForm();
</script>

<template>
  <div class="p-6">
    <ProForm ref="ruleFormRef" :options="formOptions" :model="formValue" label-suffix=":" :rules="rules">
      <template #description>
        <el-form-item label="自定义插槽" prop="description">
          <el-input v-model="formValue.description" placeholder="请输入" clearable></el-input>
        </el-form-item>
      </template>
      <template #operate>
        <NGi>
          <ElButton @click="clearValidate(ruleFormRef)">取消</ElButton>
          <ElButton type='primary' @click="submitForm(ruleFormRef)">确定</ElButton>
        </NGi>
      </template>
    </ProForm>
  </div>
</template>
