import { defineStore, type PiniaPluginContext } from 'pinia'

export interface CalendarEvent {
  id: string
  title: string
  dateTime: string // ISO string
  description?: string
}

interface CalendarState {
  events: CalendarEvent[]
}

const loadEventsFromStorage = (): CalendarEvent[] => {
  try {
    const serializedState = localStorage.getItem('calendar_events')
    if (serializedState === null) {
      return []
    }
    return JSON.parse(serializedState)
  } catch (err) {
    console.error('Error loading events from localStorage:', err)
    return []
  }
}

const initialState: CalendarState = {
  events: loadEventsFromStorage(),
}

export const useCalendarStore = defineStore('calendar', {
  // --- State ---
  state: () => initialState,

  // --- Actions ---
  actions: {
    addEvent(eventData: CalendarEvent) {
      this.events.push(eventData)
    },
    editEvent(updatedEvent: CalendarEvent) {
      const index = this.events.findIndex((event) => event.id === updatedEvent.id)
      if (index !== -1) {
        this.events[index] = updatedEvent
      }
    },
    deleteEvent(id: string) {
      this.events = this.events.filter((event) => event.id !== id)
    },
  },
})

export const piniaLocalStoragePlugin = ({ store }: PiniaPluginContext) => {
  store.$subscribe(
    (_, state) => {
      if (store.$id === 'calendar') {
        localStorage.setItem('calendar_events', JSON.stringify(state.events))
      }
    },
    { detached: true },
  )
}
