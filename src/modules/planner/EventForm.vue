<script lang="ts" setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import dayjs from 'dayjs'

import type { CalendarEvent } from '@/stores/calendarStore'
import { Icons } from '@/ui/'

const MAX_TEXTAREA_HEIGHT = 250

// --- Props ---
interface EventFormProps {
  initialEvent: CalendarEvent | null
  selectedDate: dayjs.Dayjs
}
const props = defineProps<EventFormProps>()

// --- Emits ---
interface EventFormEmits {
  (event: 'save-event', data: CalendarEvent): void
  (event: 'cancel'): void
}
const emit = defineEmits<EventFormEmits>()

// --- Form State ---
interface FormInputs {
  title: string
  date: string // YYYY-MM-DD
  time: string // HH:mm
  description?: string
}

const defaultFormData: FormInputs = {
  title: '',
  date: props.selectedDate.format('YYYY-MM-DD'),
  time: '09:00',
  description: '',
}

const formData = ref<FormInputs>({ ...defaultFormData })
const initialFormDataSnapshot = ref<FormInputs>({ ...defaultFormData })

const textareaRef = ref<HTMLTextAreaElement | null>(null)

// --- Computed Properties ---
const isEditing = computed(() => !!props.initialEvent)

const isFormDirty = computed(() => {
  return (
    formData.value.title !== initialFormDataSnapshot.value.title ||
    formData.value.date !== initialFormDataSnapshot.value.date ||
    formData.value.time !== initialFormDataSnapshot.value.time ||
    formData.value.description !== initialFormDataSnapshot.value.description
  )
})

// --- Methods ---
const resizeTextarea = () => {
  if (textareaRef.value) {
    const el = textareaRef.value
    el.style.height = 'auto' // Reset height

    if (el.scrollHeight <= MAX_TEXTAREA_HEIGHT) {
      el.style.height = el.scrollHeight + 'px'
      el.style.overflowY = 'hidden'
    } else {
      el.style.height = `${MAX_TEXTAREA_HEIGHT}px`
      el.style.overflowY = 'auto'
    }
  }
}

const resetForm = () => {
  formData.value = {
    title: props.initialEvent?.title || '',
    description: props.initialEvent?.description || '',
    date: props.initialEvent
      ? dayjs(props.initialEvent.dateTime).format('YYYY-MM-DD')
      : props.selectedDate.format('YYYY-MM-DD'),
    time: props.initialEvent ? dayjs(props.initialEvent.dateTime).format('HH:mm') : '09:00',
  }
  initialFormDataSnapshot.value = { ...formData.value }
  nextTick(resizeTextarea) // Resize after content is updated
}

const handleFormSubmit = () => {
  const combinedDateTime = dayjs(`${formData.value.date} ${formData.value.time}`).toISOString()

  const eventToSave: CalendarEvent = {
    id: props.initialEvent?.id || crypto.randomUUID(),
    title: formData.value.title,
    description: formData.value.description,
    dateTime: combinedDateTime,
  }

  emit('save-event', eventToSave)
  resetForm()
}

const closeForm = () => {
  emit('cancel')
}

// --- Watchers ---
// Watch for changes in initialTask or selectedDate to reset the form
watch([() => props.initialEvent, () => props.selectedDate], () => {
  resetForm()
})

// Watch for changes in descriptionValue to resize textarea
watch(
  () => formData.value.description,
  () => {
    nextTick(resizeTextarea) // nextTick ensures DOM is updated before resizing
  },
)

// --- Lifecycle Hook ---
onMounted(() => {
  resetForm() // Initialize form on mount
})
</script>

<template>
  <form @submit.prevent="handleFormSubmit" class="space-y-3">
    <p class="font-semibold">{{ isEditing ? 'Edit Event' : 'New Event' }}</p>
    <div class="flex gap-2">
      <input
        type="date"
        v-model="formData.date"
        required
        class="rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
      />
      <input
        type="time"
        v-model="formData.time"
        required
        class="rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
      />
    </div>

    <div class="flex flex-col gap-2">
      <input
        type="text"
        v-model="formData.title"
        required
        :placeholder="isEditing ? 'Change event title...' : 'Add event title...'"
        class="rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
      />
      <textarea
        v-model="formData.description"
        ref="textareaRef"
        rows="1"
        :placeholder="isEditing ? 'Change event description...' : 'Add event description...'"
        class="flex resize-none overflow-hidden rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
      />
    </div>

    <div class="flex gap-2">
      <button
        type="submit"
        class="rounded bg-blue-600 p-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
        :disabled="!isFormDirty"
      >
        <div class="flex items-center gap-2">
          <Icons.Save v-if="isEditing" class="fill-white" />
          <Icons.Add v-else class="fill-white" />
          <span>{{ isEditing ? 'Update' : 'Add' }}</span>
        </div>
      </button>
      <button
        type="button"
        v-if="isEditing"
        @click="closeForm"
        class="flex items-center gap-2 rounded bg-gray-300 p-2 text-gray-700 hover:bg-gray-400"
      >
        <Icons.Close />
        Close
      </button>
    </div>
  </form>
</template>
