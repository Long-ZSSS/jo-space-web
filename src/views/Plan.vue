<template>
  <div class="plan-page">
    <n-card>
      <n-tabs type="line" animated>
        <n-tab-pane name="week" tab="周计划">
          <plan-list type="week" />
        </n-tab-pane>
        <n-tab-pane name="month" tab="月计划">
           <plan-list type="month" />
        </n-tab-pane>
        <n-tab-pane name="quarter" tab="季度计划">
           <plan-list type="quarter" />
        </n-tab-pane>
        <n-tab-pane name="year" tab="年度计划">
           <plan-list type="year" />
        </n-tab-pane>
      </n-tabs>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { NCard, NTabs, NTabPane } from 'naive-ui'
import PlanList from './plan/PlanList.vue'
</script>
