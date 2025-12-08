import { createRouter, createWebHistory } from 'vue-router'

import EventsPlanner from '@/modules/planner/EventsPlanner.vue'
import StopWatch from '@/modules/stopwatch/StopWatch.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'stopwatch',
      component: StopWatch,
    },
    {
      path: '/planner',
      name: 'planner',
      component: EventsPlanner,
    },
  ],
})

export default router
