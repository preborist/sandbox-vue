import { createRouter, createWebHistory } from 'vue-router'
import StopWatch from '../modules/stopwatch/StopWatch.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'stopwatch',
      component: StopWatch,
    },
  ],
})

export default router
