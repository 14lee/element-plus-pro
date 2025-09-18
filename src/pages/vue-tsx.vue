<script setup lang="tsx">
import { ref } from 'vue';
import { ElButton } from 'element-plus';

const status = ref(true);

function handleClick() {
  status.value = !status.value;
}

const Test = () => <ElButton type="primary" onClick={handleClick}>test</ElButton>

if (status.value) {
  defineRender(() => {
    return (
      <div>
        <Test></Test>
        <el-button>test1</el-button>
      </div>
    )
  })
} else {
  defineRender(() => {
    return (
      <div>error</div>
    )
  })
}
</script>
