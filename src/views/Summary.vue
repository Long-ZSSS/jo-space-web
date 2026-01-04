<template>
  <div class="summary-page">
    <n-card>
      <n-tabs type="line" animated>
        <n-tab-pane name="day" tab="日总结">
          <summary-list type="day" />
        </n-tab-pane>
        <n-tab-pane name="week" tab="周总结">
          <summary-list type="week" />
        </n-tab-pane>
        <n-tab-pane name="month" tab="月总结">
           <summary-list type="month" />
        </n-tab-pane>
        <n-tab-pane name="quarter" tab="季度总结">
           <summary-list type="quarter" />
        </n-tab-pane>
        <n-tab-pane name="year" tab="年度总结">
           <summary-list type="year" />
        </n-tab-pane>
      </n-tabs>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { NCard, NTabs, NTabPane } from 'naive-ui'
import SummaryList from './summary/SummaryList.vue'
</script>
