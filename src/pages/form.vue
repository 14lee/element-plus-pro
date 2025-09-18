<script setup lang="ts">
import { useElementSize } from '@vueuse/core'
import { reactive, useTemplateRef } from 'vue'

const formInline = reactive({
  user: '',
  region: '',
  date: '',
  radioValue: false,
  inputValue: '',
})

const onSubmit = () => {
  console.log('submit!')
}

const el = useTemplateRef('el')

const { width, height } = useElementSize(el)
</script>

<template>
  <div class="p-4 h-full w-full">
    <div class="p-4 border border-gray-300 rounded" ref="el">
      <el-form :inline="true" :model="formInline" class="demo-form-inline">
        <n-grid x-gap="20" cols="1 600:2 900:3">
          <n-gi>
            <el-form-item label="Approved by">
              <el-input class="!w-[200px]" v-model="formInline.user" placeholder="Approved by" clearable />
            </el-form-item>
          </n-gi>
          <n-gi>
            <el-form-item label="Activity time">
              <el-date-picker class="!w-[200px]" v-model="formInline.date" type="date" placeholder="Pick a date"
                clearable />
            </el-form-item>
          </n-gi>
          <n-gi>
            <el-form-item label="Activity zone">
              <el-select class="!w-[200px]" v-model="formInline.region" placeholder="Activity zone" clearable>
                <el-option label="Zone one" value="shanghai" />
                <el-option label="Zone two" value="beijing" />
              </el-select>
            </el-form-item>
          </n-gi>
          <n-gi>
            <el-form-item label="Approved by">
              <el-input class="!w-[200px]" v-model="formInline.user" placeholder="Approved by" clearable />
            </el-form-item>
          </n-gi>
          <n-gi span="2">
            <el-form-item label="Activity time">
              <el-space wrap>
                <el-date-picker class="!w-[200px]" v-model="formInline.date" type="date" placeholder="Pick a date"
                  clearable />
                <el-text>选择：</el-text>
                <el-radio v-model="formInline.radioValue"></el-radio>
                <el-input v-model="formInline.inputValue" placeholder="请输入"></el-input>
                <el-date-picker class="!w-[200px]" v-model="formInline.date" type="date" placeholder="Pick a date"
                  clearable />
                <el-text>选择：</el-text>
                <el-radio v-model="formInline.radioValue"></el-radio>
                <el-input v-model="formInline.inputValue" placeholder="请输入"></el-input>
                <el-date-picker class="!w-[200px]" v-model="formInline.date" type="date" placeholder="Pick a date"
                  clearable />
                <el-text>选择：</el-text>
                <el-radio v-model="formInline.radioValue"></el-radio>
                <el-input v-model="formInline.inputValue" placeholder="请输入"></el-input>
              </el-space>
            </el-form-item>
          </n-gi>
          <n-gi>
            <el-form-item label="Activity zone">
              <el-select class="!w-[200px]" v-model="formInline.region" placeholder="Activity zone" clearable>
                <el-option label="Zone one" value="shanghai" />
                <el-option label="Zone two" value="beijing" />
              </el-select>
            </el-form-item>
          </n-gi>
          <n-gi>
            <el-form-item>
              <el-button type="primary" @click="onSubmit">Query</el-button>
            </el-form-item>
          </n-gi>
        </n-grid>
      </el-form>
      <div>widht: {{ width }}</div>
      <div>height: {{ height }}</div>
    </div>
  </div>
</template>

<style scoped>
main {
  display: grid;
  grid-template-rows: repeat(2, 50px);
  grid-template-columns: repeat(2, 1fr);
  grid-auto-columns: 200px;
  grid-auto-rows: 200px;
}

main>div {
  background: blueviolet;
  background-clip: content-box;
  border: solid 1px #ddd;
  color: white;
}

main>div:nth-child(2) {
  grid-area: 3/3/4/3;
}
</style>
