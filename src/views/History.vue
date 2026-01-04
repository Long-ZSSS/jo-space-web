<template>
  <div class="history-page" @wheel.prevent="handleWheel">
    <div class="timeline-container" :style="{ transform: `scale(${scale})`, transformOrigin: 'center top' }">
      <n-timeline horizontal>
        <n-timeline-item
          v-for="(item, index) in historyEvents"
          :key="index"
          :type="item.type"
          :title="item.year"
          :content="item.content"
          :time="item.date"
        />
      </n-timeline>
    </div>
    <div class="controls">
        <n-button size="small" @click="scale += 0.1">+</n-button>
        <span class="scale-text">{{ (scale * 100).toFixed(0) }}%</span>
        <n-button size="small" @click="scale -= 0.1">-</n-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { NTimeline, NTimelineItem, NButton } from 'naive-ui'

const scale = ref(1)

const historyEvents = ref([
    { year: '1990', date: '1990-01-01', content: '出生', type: 'success' },
    { year: '2008', date: '2008-09-01', content: '上大学', type: 'info' },
    { year: '2012', date: '2012-07-01', content: '毕业工作', type: 'warning' },
    { year: '2025', date: '2025-12-01', content: '搭建 Jo Space 系统', type: 'error' }
])

const handleWheel = (e: WheelEvent) => {
    if (e.deltaY < 0) {
        scale.value = Math.min(scale.value + 0.1, 3)
    } else {
        scale.value = Math.max(scale.value - 0.1, 0.5)
    }
}
</script>

<style scoped>
.history-page {
    height: 100%;
    overflow: hidden;
    position: relative;
    padding: 50px;
    background: #fff;
}
.timeline-container {
    transition: transform 0.1s;
    padding-top: 100px;
    display: flex;
    justify-content: center;
}
.controls {
    position: absolute;
    bottom: 20px;
    right: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(255,255,255,0.8);
    padding: 5px;
    border-radius: 4px;
}
</style>
