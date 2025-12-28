import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/levels',
      name: 'levels',
      component: () => import('../views/LevelSelectView.vue')
    },
    {
      path: '/play/:variant',
      name: 'play',
      component: () => import('../views/GameView.vue'),
      props: true
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('../views/SettingsView.vue')
    },
    {
      path: '/stats',
      name: 'stats',
      component: () => import('../views/StatisticsView.vue')
    }
  ]
})

export default router

