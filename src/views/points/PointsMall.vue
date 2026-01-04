<template>
  <div class="points-mall">
    <n-card title="积分商城" size="large">
      <template #header-extra>
        <n-space>
            <n-statistic label="当前积分" :value="balance.balance">
              <template #suffix>分</template>
            </n-statistic>
            <n-button @click="$router.push('/points/history')">积分记录</n-button>
            <n-button @click="$router.push('/points/admin')">管理商品</n-button>
        </n-space>
      </template>
      
      <n-grid x-gap="12" y-gap="12" :cols="4">
        <n-gi v-for="item in products" :key="item.id">
          <n-card :title="item.name">
            <template #cover>
              <div class="product-image">
                 <!-- Placeholder for image -->
                 <div class="image-placeholder">{{ item.name[0] }}</div>
              </div>
            </template>
            <p>{{ item.description }}</p>
            <div class="product-footer">
              <span class="cost">{{ item.cost }} 积分</span>
              <n-button type="primary" size="small" @click="handleExchange(item)" :disabled="balance.balance < item.cost">
                兑换
              </n-button>
            </div>
          </n-card>
        </n-gi>
      </n-grid>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useMessage, NCard, NGrid, NGi, NButton, NStatistic, NSpace } from 'naive-ui'
import { getProducts, getBalance, exchangeProduct } from '../../api/points'

const message = useMessage()
const products = ref([])
const balance = ref({ balance: 0 })

const loadData = async () => {
  try {
    const resProd = await getProducts()
    products.value = resProd.data
    const resBal = await getBalance()
    balance.value = resBal.data
  } catch (e) {
    message.error('加载失败')
  }
}

const handleExchange = async (item: any) => {
  try {
    await exchangeProduct(item.id)
    message.success(`兑换 ${item.name} 成功`)
    loadData() // Refresh balance
  } catch (e: any) {
    message.error(e.message || '兑换失败')
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.points-mall {
  padding: 20px;
}
.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}
.cost {
  color: #d03050;
  font-weight: bold;
  font-size: 16px;
}
.product-image {
  height: 150px;
  background-color: #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: center;
}
.image-placeholder {
    font-size: 40px;
    color: #ccc;
}
</style>
