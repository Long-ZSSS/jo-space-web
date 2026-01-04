<template>
  <div class="holdings-list">
     <n-data-table :columns="columns" :data="data" />
  </div>
</template>

<script setup lang="ts">
import { ref, h } from 'vue'
import { NDataTable, NTag } from 'naive-ui'

const data = ref([
    { code: '600519', name: '贵州茅台', cost: 1600, price: 1750, shares: 100 },
    { code: '000858', name: '五粮液', cost: 180, price: 160, shares: 500 }
])

const columns = [
    { title: '代码', key: 'code' },
    { title: '名称', key: 'name' },
    { title: '成本价', key: 'cost' },
    { title: '现价', key: 'price' },
    { title: '持仓数量', key: 'shares' },
    { 
        title: '市值', 
        key: 'marketValue',
        render(row: any) {
            return (row.price * row.shares).toFixed(2)
        }
    },
    {
        title: '盈亏',
        key: 'profit',
        render(row: any) {
            const profit = (row.price - row.cost) * row.shares
            const color = profit >= 0 ? 'red' : 'green' // China market red is up
            return h('span', { style: { color, fontWeight: 'bold' } }, profit.toFixed(2))
        }
    }
]
</script>
