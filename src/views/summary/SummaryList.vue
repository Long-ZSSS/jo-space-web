<template>
  <div class="summary-list">
    <div class="header-actions">
      <n-button type="primary" @click="handleAdd">新增总结</n-button>
    </div>
    <n-data-table :columns="columns" :data="data" :pagination="pagination" />

    <n-modal v-model:show="showModal" preset="card" :title="modalTitle" style="width: 600px">
      <n-form>
        <n-form-item label="总结内容">
          <n-input type="textarea" v-model:value="formValue.content" :rows="5" />
        </n-form-item>
        <n-button type="primary" @click="handleSave">保存</n-button>
      </n-form>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { NButton, NDataTable, NModal, NForm, NFormItem, NInput, useMessage } from 'naive-ui'

const props = defineProps<{ type: string }>()
const message = useMessage()

const showModal = ref(false)
const isEdit = ref(false)
const editingId = ref<number | null>(null)

const formValue = ref({
  content: ''
})

const data = ref([
  { id: 1, content: '今天主要完成了项目的基础搭建，遇到了一些环境问题，但都解决了。', createAt: '2025-12-01' }
])

const columns = [
  { title: 'ID', key: 'id', width: 60 },
  { title: '内容', key: 'content', ellipsis: { tooltip: true } },
  { title: '创建时间', key: 'createAt', width: 150 },
  {
    title: '操作',
    key: 'actions',
    width: 150,
    render(row: any) {
      return [
          h(NButton, { size: 'small', onClick: () => handleEdit(row), style: 'margin-right: 8px' }, { default: () => '编辑' }),
          h(NButton, { size: 'small', type: 'error', onClick: () => handleDelete(row) }, { default: () => '删除' })
      ]
    }
  }
]

const pagination = { pageSize: 10 }

const modalTitle = computed(() => isEdit.value ? '编辑总结' : '新增总结')

const handleAdd = () => {
    isEdit.value = false
    formValue.value = { content: '' }
    showModal.value = true
}

const handleEdit = (row: any) => {
    isEdit.value = true
    editingId.value = row.id
    formValue.value = { content: row.content }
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
