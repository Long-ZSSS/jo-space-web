<template>
  <div class="points-history">
    <n-card title="积分记录" size="large">
      <template #header-extra>
        <n-button @click="$router.push('/points/mall')">返回商城</n-button>
      </template>
      
      <n-data-table
        :columns="columns"
        :data="data"
        :pagination="pagination"
      />
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { NCard, NDataTable, NButton, NTag } from 'naive-ui'
import { getHistory } from '../../api/points'

const data = ref([])
const pagination = { pageSize: 10 }

const columns = [
  {
    title: '时间',
    key: 'createTime'
  },
  {
    title: '类型',
    key: 'type',
    render(row: any) {
      return row.type === 'EARN' 
        ? h(NTag, { type: 'success' }, { default: () => '获取' })
        : h(NTag, { type: 'error' }, { default: () => '消耗' })
    }
  },
  {
    title: '来源',
    key: 'source'
  },
  {
    title: '变动积分',
    key: 'points',
    render(row: any) {
        return row.points > 0 ? `+${row.points}` : `${row.points}`
    }
  },
  {
    title: '描述',
    key: 'description'
  }
]

// Helper for h function usage in script setup with naive-ui
import { h } from 'vue'

const loadData = async () => {
  try {
    const res = await getHistory()
    data.value = res.data
  } catch (e) {
    console.error(e)
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.points-history {
  padding: 20px;
}
</style>
