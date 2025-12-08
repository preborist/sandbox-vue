<script lang="ts" setup>
import { computed, onUnmounted, ref, watch } from 'vue'
import { twMerge } from 'tailwind-merge'

// --- Types ---
interface Lap {
  id: number
  lapTime: number
}

// --- State Management ---
const time = ref<number>(0)
const isRunning = ref<boolean>(false)
const laps = ref<Lap[]>([])
const prevTime = ref<number>(0)
let intervalId: number | null = null

// --- Computed Properties ---
const bestTime = computed<number | null>(() => {
  if (laps.value.length === 0) return null
  const lapTimes = laps.value.map((lap) => lap.lapTime).filter((t) => t > 0)
  return lapTimes.length === 0 ? null : Math.min(...lapTimes)
})

const worstTime = computed<number | null>(() => {
  if (laps.value.length === 0) return null
  const lapTimes = laps.value.map((lap) => lap.lapTime).filter((t) => t > 0)
  return lapTimes.length === 0 ? null : Math.max(...lapTimes)
})

// --- Methods ---
const formatTime = (ms: number): string => {
  const minutes = Math.floor((ms / 60000) % 60)
  const seconds = Math.floor((ms / 1000) % 60)
  const milliseconds = Math.floor((ms / 10) % 100)
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`
}

const handleLap = () => {
  const currentLapTime = time.value - prevTime.value

  const newLap: Lap = {
    id: laps.value.length + 1,
    lapTime: currentLapTime,
  }

  laps.value = [newLap, ...laps.value]
  prevTime.value = time.value
}

const handleReset = () => {
  isRunning.value = false
  time.value = 0
  laps.value = []
  prevTime.value = 0
  if (intervalId !== null) {
    clearInterval(intervalId)
    intervalId = null
  }
}

const toggleRunning = () => {
  isRunning.value = !isRunning.value
}

// --- Watcher ---
watch(isRunning, (newIsRunning) => {
  if (newIsRunning) {
    intervalId = setInterval(() => {
      time.value += 10
    }, 10)
  } else if (intervalId !== null) {
    clearInterval(intervalId)
    intervalId = null
  }
})

// --- Lifecycle Hook ---
onUnmounted(() => {
  if (intervalId !== null) {
    clearInterval(intervalId)
  }
})
</script>

<template>
  <div
    class="flex max-h-[80vh] flex-col items-center justify-center rounded-xl bg-slate-50 p-6 shadow-lg"
  >
    <h2 class="mb-4 text-3xl font-bold text-gray-800">Stopwatch</h2>

    <div class="mb-8 font-mono text-6xl text-blue-600">{{ formatTime(time) }}</div>

    <div class="flex justify-between gap-4 px-8">
      <button
        @click="isRunning ? handleLap() : handleReset()"
        :disabled="!isRunning && time === 0"
        :class="
          twMerge(
            'rounded-full px-6 py-3 text-lg font-semibold transition disabled:opacity-50',
            !isRunning && time === 0
              ? 'bg-gray-200 text-gray-500'
              : isRunning
                ? 'bg-slate-300 text-slate-800 hover:bg-slate-400'
                : 'bg-red-500 text-white hover:bg-red-600',
          )
        "
      >
        {{ isRunning ? 'Lap' : 'Reset' }}
      </button>

      <button
        @click="toggleRunning"
        :class="
          twMerge(
            'rounded-full px-6 py-3 text-lg font-semibold text-white transition',
            isRunning ? 'bg-amber-500 hover:bg-amber-600' : 'bg-green-600 hover:bg-green-700',
          )
        "
      >
        {{ isRunning ? 'Pause' : time > 0 ? 'Resume' : 'Start' }}
      </button>
    </div>

    <div v-if="laps.length > 0" class="mt-8 w-full overflow-y-auto border-t pt-4">
      <ul class="space-y-1">
        <li
          v-for="lap in laps"
          :key="lap.id"
          :class="
            twMerge(
              'flex justify-between gap-4 rounded p-2 font-mono text-lg transition',
              lap.lapTime === bestTime &&
                laps.length > 1 &&
                'bg-green-100 font-bold text-green-700',
              lap.lapTime === worstTime && laps.length > 1 && 'bg-red-100 font-bold text-red-700',
            )
          "
        >
          <span>Lap {{ lap.id }}</span>
          <span class="text-right">{{ formatTime(lap.lapTime) }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
