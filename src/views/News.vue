<template>
  <div class="news-page">
    <n-card>
      <n-tabs type="line" animated>
        <n-tab-pane name="politics" tab="时政">
          <news-list type="politics" />
        </n-tab-pane>
        <n-tab-pane name="economy" tab="经济">
          <news-list type="economy" />
        </n-tab-pane>
        <n-tab-pane name="military" tab="军事">
           <news-list type="military" />
        </n-tab-pane>
      </n-tabs>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { NCard, NTabs, NTabPane } from 'naive-ui'
import NewsList from './news/NewsList.vue'
</script>
