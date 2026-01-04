import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import MainLayout from '../layout/MainLayout.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: Login
  },
  {
    path: '/register',
    name: 'register',
    component: Register
  },
  {
    path: '/',
    component: MainLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('../views/Home.vue')
      },
      {
        path: 'record',
        name: 'record',
        component: () => import('../views/Record.vue')
      },
      {
        path: 'plan',
        name: 'plan',
        component: () => import('../views/Plan.vue')
      },
      {
        path: 'summary',
        name: 'summary',
        component: () => import('../views/Summary.vue')
      },
      {
        path: 'news',
        name: 'news',
        component: () => import('../views/News.vue')
      },
      {
        path: 'investment',
        name: 'investment',
        component: () => import('../views/Investment.vue')
      },
      {
        path: 'history',
        name: 'history',
        component: () => import('../views/History.vue')
      },
      {
        path: 'points/mall',
        name: 'points-mall',
        component: () => import('../views/points/PointsMall.vue')
      },
      {
        path: 'points/admin',
        name: 'points-admin',
        component: () => import('../views/points/PointsAdmin.vue')
      },
      {
        path: 'points/history',
        name: 'points-history',
        component: () => import('../views/points/PointsHistory.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
