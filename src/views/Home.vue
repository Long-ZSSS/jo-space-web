<template>
    <div class="home-dashboard">
        <n-grid x-gap="12" y-gap="12" :cols="4">
            <n-gi>
                <n-card title="今日消费">
                    <div class="stat-value">¥ 128.50</div>
                </n-card>
            </n-gi>
            <n-gi>
                <n-card title="今日学习">
                    <div class="stat-value">2.5 小时</div>
                </n-card>
            </n-gi>
            <n-gi>
                <n-card title="今日运动">
                    <div class="stat-value">1 小时</div>
                </n-card>
            </n-gi>
            <n-gi>
                <n-card title="本月收益">
                    <div class="stat-value positive">+5.2%</div>
                </n-card>
            </n-gi>
        </n-grid>

        <div class="chart-section" style="margin-top: 24px;">
            <n-card title="近期趋势">
                <div class="placeholder-chart">
                    (图表展示区域 - 可接入ECharts)
                </div>
            </n-card>
        </div>
    </div>
</template>

<script setup lang="ts">
import { NGrid, NGi, NCard } from 'naive-ui'
</script>

<style scoped>
.stat-value {
    font-size: 24px;
    font-weight: bold;
    color: #333;
}

.positive {
    color: #18a058;
}

.placeholder-chart {
    height: 300px;
    background: #f9f9f9;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
}
</style>
