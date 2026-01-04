<template>
  <div class="points-admin">
    <n-card title="商品管理" size="large">
      <template #header-extra>
        <n-button @click="$router.push('/points/mall')">返回商城</n-button>
      </template>
      
      <n-form ref="formRef" :model="formValue" label-placement="left" label-width="80">
        <n-form-item label="商品名称" path="name">
          <n-input v-model:value="formValue.name" placeholder="请输入商品名称" />
        </n-form-item>
        <n-form-item label="描述" path="description">
          <n-input v-model:value="formValue.description" type="textarea" placeholder="请输入描述" />
        </n-form-item>
        <n-form-item label="所需积分" path="cost">
          <n-input-number v-model:value="formValue.cost" placeholder="请输入所需积分" />
        </n-form-item>
        <n-form-item label="类型" path="type">
          <n-select v-model:value="formValue.type" :options="typeOptions" />
        </n-form-item>
        <n-form-item>
          <n-button type="primary" @click="handleSubmit">添加商品</n-button>
        </n-form-item>
      </n-form>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMessage, NCard, NForm, NFormItem, NInput, NInputNumber, NSelect, NButton } from 'naive-ui'
import { addProduct } from '../../api/points'

const message = useMessage()
const formValue = ref({
  name: '',
  description: '',
  cost: 100,
  type: 'entertainment',
  imageUrl: ''
})

const typeOptions = [
  { label: '娱乐', value: 'entertainment' },
  { label: '实物', value: 'physical' },
  { label: '服务', value: 'service' }
]

const handleSubmit = async () => {
  if (!formValue.value.name || !formValue.value.cost) {
    message.error('请填写完整信息')
    return
  }
  try {
    await addProduct(formValue.value)
    message.success('添加成功')
    formValue.value = {
        name: '',
        description: '',
        cost: 100,
        type: 'entertainment',
        imageUrl: ''
    }
  } catch (e: any) {
    message.error(e.message || '添加失败')
  }
}
</script>

<style scoped>
.points-admin {
  padding: 20px;
}
</style>
