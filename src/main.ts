import { createApp } from 'vue'
import { VueQueryPlugin } from '@tanstack/vue-query'
import dayjs from 'dayjs'
import localeData from 'dayjs/plugin/localeData'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import weekday from 'dayjs/plugin/weekday'
import { createPinia } from 'pinia'

import { piniaLocalStoragePlugin } from './stores/calendarStore'
import App from './App.vue'
import router from './router'

import 'vue-sonner/style.css'
import './assets/main.css'

import 'dayjs/locale/en-ca'
import 'dayjs/locale/uk'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(localizedFormat)
dayjs.extend(weekday)
dayjs.extend(localeData)
const userLocale = (typeof navigator !== 'undefined' && navigator.language) || 'en'
dayjs.locale(userLocale)

const app = createApp(App)
const pinia = createPinia()

pinia.use(piniaLocalStoragePlugin)
app.use(pinia)
app.use(VueQueryPlugin)
app.use(router)

app.mount('#app')
