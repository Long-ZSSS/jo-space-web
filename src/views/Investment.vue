<template>
  <div class="investment-page">
    <n-card>
      <n-tabs type="line" animated>
        <n-tab-pane name="holdings" tab="持仓详情">
          <holdings-list />
        </n-tab-pane>
        <n-tab-pane name="review" tab="总结复盘">
          <investment-review />
        </n-tab-pane>
      </n-tabs>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { NCard, NTabs, NTabPane } from 'naive-ui'
import HoldingsList from './investment/HoldingsList.vue'
import InvestmentReview from './investment/InvestmentReview.vue'
</script>
