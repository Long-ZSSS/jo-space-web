<template>
  <n-layout has-sider style="height: 100vh">
    <n-layout-sider
      bordered
      collapse-mode="width"
      :collapsed-width="64"
      :width="240"
      :collapsed="collapsed"
      show-trigger
      @collapse="collapsed = true"
      @expand="collapsed = false"
    >
      <div class="logo">Jo Space</div>
      <n-menu
        :collapsed="collapsed"
        :collapsed-width="64"
        :collapsed-icon-size="22"
        :options="menuOptions"
        v-model:value="activeKey"
        @update:value="handleMenuUpdate"
      />
    </n-layout-sider>
    <n-layout>
      <n-layout-header bordered class="header">
        <div class="header-content">
            <h2>个人人生记录系统</h2>
            <div class="user-info">
                <span>User</span>
                <n-button size="small" @click="logout">退出</n-button>
            </div>
        </div>
      </n-layout-header>
      <n-layout-content content-style="padding: 24px;">
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { h, ref, computed } from 'vue'
import { NIcon, useMessage, NLayout, NLayoutSider, NLayoutHeader, NLayoutContent, NMenu, NButton } from 'naive-ui'
import type { MenuOption } from 'naive-ui'
import { useRouter, useRoute } from 'vue-router'
import {
  HomeOutline as HomeIcon,
  CalendarOutline as RecordIcon,
  ListOutline as PlanIcon,
  DocumentTextOutline as SummaryIcon,
  NewspaperOutline as NewsIcon,
  TrendingUpOutline as InvestIcon,
  TimeOutline as HistoryIcon,
  CartOutline as MallIcon
} from '@vicons/ionicons5'

const router = useRouter()
const route = useRoute()
const message = useMessage()

const collapsed = ref(false)

function renderIcon(icon: any) {
  return () => h(NIcon, null, { default: () => h(icon) })
}

const menuOptions: MenuOption[] = [
  {
    label: '首页',
    key: 'dashboard',
    icon: renderIcon(HomeIcon)
  },
  {
    label: '记录',
    key: 'record',
    icon: renderIcon(RecordIcon)
  },
  {
    label: '计划',
    key: 'plan',
    icon: renderIcon(PlanIcon)
  },
  {
    label: '总结复盘',
    key: 'summary',
    icon: renderIcon(SummaryIcon)
  },
  {
    label: '新闻',
    key: 'news',
    icon: renderIcon(NewsIcon)
  },
  {
    label: '投资',
    key: 'investment',
    icon: renderIcon(InvestIcon)
  },
  {
    label: '历史',
    key: 'history',
    icon: renderIcon(HistoryIcon)
  },
  {
    label: '积分商城',
    key: 'points-mall',
    icon: renderIcon(MallIcon)
  }
]

const activeKey = computed(() => {
    return (route.name as string) || 'dashboard'
})

const handleMenuUpdate = (key: string) => {
    router.push({ name: key })
}

const logout = () => {
    message.info('已退出登录')
    router.push('/login')
}
</script>

<style scoped>
.logo {
    height: 64px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 20px;
    font-weight: bold;
    color: #18a058;
    border-bottom: 1px solid #efeff5;
}
.header {
    height: 64px;
    padding: 0 24px;
}
.header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
}
.user-info {
    display: flex;
    align-items: center;
    gap: 12px;
}
</style>
