<script lang="ts" setup>
import { computed } from 'vue'
import dayjs from 'dayjs'
import { twMerge } from 'tailwind-merge'

import type { CalendarEvent } from '@/stores/calendarStore'

// --- Props ---
interface CalendarDayProps {
  day: dayjs.Dayjs
  currentDate: dayjs.Dayjs
  dayEvents: CalendarEvent[]
}
const props = defineProps<CalendarDayProps>()

// --- Emits ---
interface CalendarDayEmits {
  (event: 'date-click', day: dayjs.Dayjs): void
}
const emit = defineEmits<CalendarDayEmits>()

const MAX_EVENTS_VISIBLE = 2

const today = dayjs()
const isToday = computed(() => props.day.isSame(today, 'day'))
const isCurrentMonth = computed(() => props.day.isSame(props.currentDate, 'month'))
const isPastDay = computed(() => props.day.isBefore(today, 'day'))
const visibleEvents = computed(() => props.dayEvents.slice(0, MAX_EVENTS_VISIBLE))

// --- Methods ---
const onDateClick = (day: dayjs.Dayjs) => {
  emit('date-click', day)
}
</script>

<template>
  <button
    @click="onDateClick(day)"
    :class="
      twMerge(
        'relative cursor-pointer border-r border-b p-2 transition hover:bg-blue-50',
        !isCurrentMonth && 'bg-gray-50 text-gray-400',
        isPastDay && '&& opacity-50 hover:bg-transparent',
      )
    "
  >
    <div
      :class="
        twMerge(
          'mb-1 flex h-7 w-7 items-center justify-center rounded-full text-sm font-medium',
          isToday && isCurrentMonth && 'bg-blue-600 text-white',
          !isCurrentMonth && 'text-gray-400',
          isToday && !isCurrentMonth && 'border border-blue-600 bg-transparent text-blue-600',
        )
      "
    >
      {{ day.format('D') }}
    </div>

    <div class="flex h-[50px] flex-col gap-1 overflow-hidden">
      <div
        v-for="event in visibleEvents"
        :key="event.id"
        :class="
          twMerge(
            'flex w-full truncate rounded px-1 text-[10px]',
            isCurrentMonth ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-500',
          )
        "
      >
        <span className="mr-1 font-bold">{{ dayjs(event.dateTime).format('HH:mm') }}</span>
        <span title="event.title">{{ event.title }}</span>
      </div>

      <span
        v-if="dayEvents.length > MAX_EVENTS_VISIBLE"
        :class="twMerge('pl-1 text-[10px]', isCurrentMonth ? 'text-gray-500' : 'text-gray-400')"
      >
        + {{ dayEvents.length - MAX_EVENTS_VISIBLE }} more
      </span>
    </div>
  </button>
</template>
