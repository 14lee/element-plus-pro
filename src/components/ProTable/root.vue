<template>
  <div class="pro-root">
    <slot></slot>
  </div>
</template>

<style>
.pro-root {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pro-root .el-pagination {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
</style>
