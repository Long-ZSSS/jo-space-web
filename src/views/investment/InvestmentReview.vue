<template>
  <div class="investment-review">
     <div class="header-actions">
         <n-button type="primary" @click="showModal = true">新增复盘</n-button>
     </div>
     <n-data-table :columns="columns" :data="data" />
     
     <n-modal v-model:show="showModal" preset="card" title="新增复盘" style="width: 500px">
         <n-form>
             <n-form-item label="日期">
                 <n-date-picker v-model:value="formValue.date" type="date" />
             </n-form-item>
             <n-form-item label="类型">
                 <n-select v-model:value="formValue.type" :options="typeOptions" />
             </n-form-item>
             <n-form-item label="内容">
                 <n-input type="textarea" v-model:value="formValue.content" />
             </n-form-item>
             <n-button type="primary" @click="handleSave">保存</n-button>
         </n-form>
     </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, h } from 'vue'
import { NDataTable, NButton, NModal, NForm, NFormItem, NInput, NSelect, NDatePicker, NTag } from 'naive-ui'
import dayjs from 'dayjs'

const showModal = ref(false)
const formValue = ref({
    date: Date.now(),
    type: 'daily',
    content: ''
})

const typeOptions = [
    { label: '每日复盘', value: 'daily' },
    { label: '清仓总结', value: 'clearance' }
]

const data = ref([
    { date: '2025-12-01', type: 'daily', content: '今日大盘震荡，未进行操作。' }
])

const columns = [
    { title: '日期', key: 'date' },
    { 
        title: '类型', 
        key: 'type',
        render(row: any) {
            return row.type === 'daily' ? '每日复盘' : '清仓总结'
        }
    },
    { title: '内容', key: 'content' }
]

const handleSave = () => {
    data.value.push({
        date: dayjs(formValue.value.date).format('YYYY-MM-DD'),
        type: formValue.value.type,
        content: formValue.value.content
    })
    showModal.value = false
}
</script>
