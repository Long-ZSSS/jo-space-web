<template>
  <div class="plan-list">
    <div class="header-actions">
      <n-button type="primary" @click="handleAdd">新增计划</n-button>
    </div>
    <n-data-table :columns="columns" :data="data" :pagination="pagination" />

    <n-modal v-model:show="showModal" preset="card" :title="modalTitle" style="width: 500px">
      <n-form>
        <n-form-item label="计划内容">
          <n-input type="textarea" v-model:value="formValue.content" />
        </n-form-item>
        <n-form-item label="状态">
           <n-select v-model:value="formValue.status" :options="statusOptions" />
        </n-form-item>
        <n-button type="primary" @click="handleSave">保存</n-button>
      </n-form>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { NButton, NDataTable, NModal, NForm, NFormItem, NInput, NSelect, useMessage, NTag } from 'naive-ui'

const props = defineProps<{ type: string }>()
const message = useMessage()

const showModal = ref(false)
const isEdit = ref(false)
const editingId = ref<number | null>(null)

const formValue = ref({
  content: '',
  status: 'pending'
})

const statusOptions = [
    { label: '未开始', value: 'pending' },
    { label: '进行中', value: 'in_progress' },
    { label: '已完成', value: 'completed' }
]

const data = ref([
  { id: 1, content: '完成 Vue3 项目搭建', status: 'in_progress', createAt: '2025-12-01' },
  { id: 2, content: '阅读《Vuejs设计与实现》', status: 'pending', createAt: '2025-12-01' }
])

const columns = [
  { title: 'ID', key: 'id', width: 60 },
  { title: '内容', key: 'content' },
  { 
      title: '状态', 
      key: 'status',
      render(row: any) {
          return h(NTag, { type: row.status === 'completed' ? 'success' : row.status === 'in_progress' ? 'warning' : 'default' }, 
          { default: () => statusOptions.find(o => o.value === row.status)?.label })
      }
  },
  { title: '创建时间', key: 'createAt' },
  {
    title: '操作',
    key: 'actions',
    render(row: any) {
      return [
          h(NButton, { size: 'small', onClick: () => handleEdit(row), style: 'margin-right: 8px' }, { default: () => '编辑' }),
          h(NButton, { size: 'small', type: 'error', onClick: () => handleDelete(row) }, { default: () => '删除' })
      ]
    }
  }
]

const pagination = { pageSize: 10 }

const modalTitle = computed(() => isEdit.value ? '编辑计划' : '新增计划')

const handleAdd = () => {
    isEdit.value = false
    formValue.value = { content: '', status: 'pending' }
    showModal.value = true
}

const handleEdit = (row: any) => {
    isEdit.value = true
    editingId.value = row.id
    formValue.value = { content: row.content, status: row.status }
    showModal.value = true
}

const handleDelete = (row: any) => {
    data.value = data.value.filter(item => item.id !== row.id)
    message.success('删除成功')
}

const handleSave = () => {
    if (isEdit.value && editingId.value) {
        const index = data.value.findIndex(item => item.id === editingId.value)
        if (index > -1) {
            data.value[index] = { ...data.value[index], ...formValue.value }
        }
    } else {
        data.value.push({
            id: Date.now(),
            content: formValue.value.content,
            status: formValue.value.status,
            createAt: new Date().toISOString().split('T')[0]
        })
    }
    showModal.value = false
    message.success('保存成功')
}
</script>

<style scoped>
.header-actions {
    margin-bottom: 16px;
}
</style>
