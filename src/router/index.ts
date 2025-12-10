import { createRouter, createWebHistory } from 'vue-router'

import NotFound from '@/modules/not-found/NotFound.vue'
import EventsPlanner from '@/modules/planner/EventsPlanner.vue'
import StopWatch from '@/modules/stopwatch/StopWatch.vue'
import WeatherWidget from '@/modules/weather/WeatherWidget.vue'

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
    {
      path: '/weather',
      name: 'weather',
      component: WeatherWidget,
    },
    {
      // This catch-all route must be the last one
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: NotFound,
    },
  ],
})

export default router
