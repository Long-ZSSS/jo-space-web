<template>
  <div class="record-page">
    <n-grid x-gap="12" :cols="2">
      <n-gi span="1">
        <n-card title="日历" style="height: 100%">
          <n-calendar
            v-model:value="selectedDate"
            #="{ year, month, date }"
            @update:value="handleDateChange"
          >
             <div v-if="hasRecord(year, month, date)" class="calendar-dot"></div>
          </n-calendar>
        </n-card>
      </n-gi>
      <n-gi span="1">
        <n-card :title="formattedDate + ' 记录详情'" style="height: 100%">
           <template #header-extra>
              <n-button type="primary" size="small" @click="showAddModal = true">新增记录</n-button>
           </template>
           
           <n-tabs type="line" animated>
              <n-tab-pane name="consumption" tab="消费">
                 <n-empty v-if="!currentRecords.consumption.length" description="无消费记录" />
                 <n-list v-else>
                    <n-list-item v-for="(item, index) in currentRecords.consumption" :key="index">
                        <div class="record-item">
                            <span>{{ item.item }}</span>
                            <span>¥{{ item.amount }}</span>
                        </div>
                    </n-list-item>
                 </n-list>
              </n-tab-pane>
              <n-tab-pane name="study" tab="学习">
                  <n-empty v-if="!currentRecords.study.length" description="无学习记录" />
                  <n-list v-else>
                    <n-list-item v-for="(item, index) in currentRecords.study" :key="index">
                         {{ item.content }} ({{ item.duration }}小时)
                    </n-list-item>
                 </n-list>
              </n-tab-pane>
              <n-tab-pane name="reading" tab="阅读">
                  <n-empty v-if="!currentRecords.reading.length" description="无阅读记录" />
                   <n-list v-else>
                    <n-list-item v-for="(item, index) in currentRecords.reading" :key="index">
                         {{ item.book }} - {{ item.pages }}页
                    </n-list-item>
                 </n-list>
              </n-tab-pane>
               <n-tab-pane name="news" tab="新闻">
                  <n-empty v-if="!currentRecords.news.length" description="无新闻记录" />
                   <n-list v-else>
                    <n-list-item v-for="(item, index) in currentRecords.news" :key="index">
                         {{ item.title }}
                    </n-list-item>
                 </n-list>
              </n-tab-pane>
               <n-tab-pane name="exercise" tab="运动">
                  <n-empty v-if="!currentRecords.exercise.length" description="无运动记录" />
                   <n-list v-else>
                    <n-list-item v-for="(item, index) in currentRecords.exercise" :key="index">
                         {{ item.type }} - {{ item.duration }}分钟
                    </n-list-item>
                 </n-list>
              </n-tab-pane>
           </n-tabs>
        </n-card>
      </n-gi>
    </n-grid>

    <n-modal v-model:show="showAddModal" preset="card" title="新增记录" style="width: 600px">
       <n-tabs type="segment">
           <n-tab-pane name="consumption" tab="消费">
               <n-form>
                   <n-form-item label="项目">
                       <n-input v-model:value="newItem.consumption.item" />
                   </n-form-item>
                   <n-form-item label="金额">
                       <n-input-number v-model:value="newItem.consumption.amount" />
                   </n-form-item>
                   <n-button type="primary" @click="addRecord('consumption')">保存</n-button>
               </n-form>
           </n-tab-pane>
           <n-tab-pane name="study" tab="学习">
                <n-form>
                   <n-form-item label="内容">
                       <n-input v-model:value="newItem.study.content" />
                   </n-form-item>
                   <n-form-item label="时长(小时)">
                       <n-input-number v-model:value="newItem.study.duration" />
                   </n-form-item>
                   <n-button type="primary" @click="addRecord('study')">保存</n-button>
               </n-form>
           </n-tab-pane>
           <!-- Other tabs simplified for brevity -->
           <n-tab-pane name="other" tab="其他">
               <div style="padding: 20px; text-align: center;">(其他类型同理)</div>
           </n-tab-pane>
       </n-tabs>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { NGrid, NGi, NCard, NCalendar, NList, NListItem, NTabs, NTabPane, NEmpty, NButton, NModal, NForm, NFormItem, NInput, NInputNumber, useMessage } from 'naive-ui'
import dayjs from 'dayjs'

import { addStudy, addExercise } from '../api/record'

const message = useMessage()
const selectedDate = ref(dayjs().valueOf())
const showAddModal = ref(false)

const formattedDate = computed(() => dayjs(selectedDate.value).format('YYYY-MM-DD'))

// Mock data storage
const records = ref<Record<string, any>>({
    '2025-12-01': {
        consumption: [{ item: '午餐', amount: 35 }],
        study: [{ content: 'Vue3 学习', duration: 2 }],
        reading: [],
        news: [],
        exercise: []
    }
})

const currentRecords = computed(() => {
    const dateKey = formattedDate.value
    return records.value[dateKey] || { consumption: [], study: [], reading: [], news: [], exercise: [] }
})

const newItem = ref({
    consumption: { item: '', amount: 0 },
    study: { content: '', duration: 0 }
})

const handleDateChange = (val: number) => {
    selectedDate.value = val
}

const hasRecord = (year: number, month: number, date: number) => {
    const d = dayjs(`${year}-${month}-${date}`).format('YYYY-MM-DD')
    // Simple check
    return !!records.value[d]
}

const addRecord = async (type: string) => {
    const dateKey = formattedDate.value
    if (!records.value[dateKey]) {
        records.value[dateKey] = { consumption: [], study: [], reading: [], news: [], exercise: [] }
    }
    
    try {
        if (type === 'consumption') {
            records.value[dateKey].consumption.push({ ...newItem.value.consumption })
            newItem.value.consumption = { item: '', amount: 0 }
        } else if (type === 'study') {
            await addStudy({
                content: newItem.value.study.content,
                duration: newItem.value.study.duration,
                recordDate: dateKey
            })
            records.value[dateKey].study.push({ ...newItem.value.study })
            newItem.value.study = { content: '', duration: 0 }
        } else if (type === 'exercise') {
            await addExercise({
                type: newItem.value.exercise.type,
                duration: newItem.value.exercise.duration,
                recordDate: dateKey
            })
            records.value[dateKey].exercise.push({ ...newItem.value.exercise })
            newItem.value.exercise = { type: '', duration: 0 }
        }
        
        message.success('添加成功')
        showAddModal.value = false
    } catch (e) {
        message.error('添加失败或服务不可用')
    }
}
</script>

<style scoped>
.calendar-dot {
    width: 6px;
    height: 6px;
    background-color: #18a058;
    border-radius: 50%;
    position: absolute;
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
}
.record-item {
    display: flex;
    justify-content: space-between;
}
</style>
