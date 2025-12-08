<script lang="ts" setup>
import { computed, ref } from 'vue'
import dayjs from 'dayjs'
import { twMerge } from 'tailwind-merge'

import { type CalendarEvent, useCalendarStore } from '@/stores/calendarStore'
import { Icons, ModalWindow } from '@/ui/'

import CalendarDay from './CalendarDay.vue'
import { generateCalendarGrid } from './calendarUtils'
import EventForm from './EventForm.vue'

// --- Pinia Store ---
const calendarStore = useCalendarStore()
// --- Local State ---
const currentDate = ref<dayjs.Dayjs>(dayjs())
const selectedDay = ref<dayjs.Dayjs | null>(null)
const daysOfWeek = ref<dayjs.WeekdayNames>(dayjs.weekdaysMin(true))
const showTaskForm = ref<boolean>(false)
const editingEvent = ref<CalendarEvent | null>(null)
const eventToDelete = ref<CalendarEvent | null>(null)

const calendarGrid = computed(() => {
  return generateCalendarGrid(currentDate.value)
})

const eventsByDate = computed(() => {
  return allEvents.value.reduce(
    (acc, event) => {
      const dateKey = dayjs(event.dateTime).format('YYYY-MM-DD')
      if (!acc[dateKey]) {
        acc[dateKey] = []
      }
      acc[dateKey].push(event)
      acc[dateKey].sort((a, b) => dayjs(a.dateTime).diff(dayjs(b.dateTime)))
      return acc
    },
    {} as Record<string, CalendarEvent[]>,
  )
})

const allEvents = computed(() => {
  return calendarStore.$state.events
})

const eventsForSelectedDate = computed(() => {
  if (!selectedDay.value) return []
  const dateKey = selectedDay.value.format('YYYY-MM-DD')
  const filtered = allEvents.value.filter((e) => dayjs(e.dateTime).format('YYYY-MM-DD') === dateKey)

  return filtered.sort((a, b) => dayjs(a.dateTime).diff(dayjs(b.dateTime)))
})

// --- Methods ---
const handleDateClick = (day: dayjs.Dayjs) => {
  selectedDay.value = day
  editingEvent.value = null
  showTaskForm.value = true
}

const handleEditClick = (event: CalendarEvent) => {
  editingEvent.value = event
  selectedDay.value = dayjs(event.dateTime)
}

const handleDeleteClick = () => {
  if (eventToDelete.value) {
    if (editingEvent.value?.id === eventToDelete.value.id) editingEvent.value = null

    calendarStore.deleteEvent(eventToDelete.value.id)
    eventToDelete.value = null
  }
}

const handleSaveEvent = (eventToSave: CalendarEvent) => {
  if (editingEvent.value) {
    calendarStore.editEvent(eventToSave)
  } else {
    calendarStore.addEvent(eventToSave)
  }
  editingEvent.value = null
}

const handleCancelEdit = () => {
  editingEvent.value = null
}
</script>

<template>
  <div class="mx-auto max-w-5xl min-w-xl rounded-xl bg-white shadow-lg">
    <div class="flex items-center justify-between bg-slate-800 p-6 text-white">
      <h2 class="text-2xl font-bold capitalize">{{ currentDate.format('MMMM YYYY') }}</h2>
      <div class="flex gap-2">
        <button
          @click="currentDate = currentDate.subtract(1, 'month')"
          class="rounded-full p-2 hover:bg-slate-700"
        >
          <Icons.ChevronLeft class="fill-white" />
        </button>
        <button
          @click="currentDate = dayjs()"
          class="rounded border border-slate-500 px-4 py-1 text-sm hover:bg-slate-700"
        >
          Today
        </button>
        <button
          @click="currentDate = currentDate.add(1, 'month')"
          class="rounded-full p-2 hover:bg-slate-700"
        >
          <Icons.ChevronRight class="fill-white" />
        </button>
      </div>
    </div>

    <div class="grid grid-cols-7 border-b bg-gray-50 text-center">
      <div
        v-for="day in daysOfWeek"
        :key="day"
        class="border-r py-2 font-semibold text-gray-600 last:border-r-0"
      >
        {{ day }}
      </div>
    </div>

    <div class="grid auto-rows-[100px] grid-cols-7">
      <CalendarDay
        v-for="day in calendarGrid"
        :key="day.format('YYYY-MM-DD')"
        :day="day"
        :dayEvents="eventsByDate[day.format('YYYY-MM-DD')] || []"
        :currentDate="currentDate"
        @date-click="handleDateClick"
      />
    </div>

    <ModalWindow
      :is-open="showTaskForm"
      @close="
        () => {
          showTaskForm = false
          editingEvent = null
        }
      "
      :title="selectedDay ? `Events on ${selectedDay.format('D MMMM')}` : ''"
    >
      <div class="space-y-4">
        <div class="max-h-60 space-y-2 overflow-y-auto">
          <div v-if="eventsForSelectedDate.length > 0">
            <div
              v-for="event in eventsForSelectedDate"
              :key="event.id"
              :class="
                twMerge(
                  'group flex items-center justify-between rounded bg-gray-50 p-3 hover:bg-gray-100',
                  event.id === editingEvent?.id && 'border border-blue-500',
                )
              "
            >
              <div class="flex">
                <p class="mr-3 font-bold">{{ dayjs(event.dateTime).format('HH:mm') }}</p>
                <div class="wrap-anywhere">
                  <p class="mb-1 font-medium">{{ event.title }}</p>
                  <p class="text-sm">{{ event.description }}</p>
                </div>
              </div>
              <div class="flex gap-2">
                <button @click="handleEditClick(event)" class="group/edit p-1">
                  <Icons.Edit class="fill-blue-500 group-hover/edit:fill-blue-700" />
                </button>
                <button @click="eventToDelete = event" class="group/delete p-1">
                  <Icons.Delete class="fill-red-500 group-hover/delete:fill-red-700" />
                </button>
              </div>
            </div>
          </div>
          <p v-else class="py-4 text-center text-gray-500">No scheduled events</p>
        </div>

        <hr />

        <EventForm
          v-if="selectedDay"
          :initialEvent="editingEvent"
          :selected-date="selectedDay"
          @save-event="handleSaveEvent"
          @cancel="handleCancelEdit"
        />
      </div>
    </ModalWindow>

    <ModalWindow
      :is-open="eventToDelete !== null"
      @close="eventToDelete = null"
      :title="`Would you like to delete the event ${eventToDelete?.title}?`"
    >
      <div class="flex gap-4">
        <button @click="handleDeleteClick" class="text-red-500 hover:text-red-700">Delete</button>
        <button @click="eventToDelete = null" class="text-blue-500 hover:text-blue-700">
          Close
        </button>
      </div>
    </ModalWindow>
  </div>
</template>
