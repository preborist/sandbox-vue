<script setup lang="ts">
import { ref } from 'vue'
import dayjs from 'dayjs'

import { useWeather } from './useWeather'
import WindCompass from './WindCompass.vue'

const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone

const { weather, loading, handleSearch, handleGeoLocation, clearWeather } = useWeather()
const cityInput = ref('')

const handleClear = () => {
  cityInput.value = ''
  clearWeather()
}

const handleSubmit = async () => {
  if (!cityInput.value.trim()) return
  await handleSearch(cityInput.value)
}
</script>

<template>
  <div class="mx-auto mt-10 max-w-lg rounded-xl bg-white p-6 shadow-lg">
    <h2 class="mb-4 text-center text-2xl font-bold">Weather App</h2>

    <form @submit.prevent="handleSubmit" class="flex gap-2">
      <input
        type="search"
        v-model="cityInput"
        placeholder="Enter city..."
        class="w-full rounded border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
      />
      <button
        type="submit"
        :disabled="loading || !cityInput.trim()"
        class="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
      >
        Search
      </button>
    </form>

    <div class="flex items-center py-4">
      <hr class="flex grow border-t border-gray-300" />
      <span class="mx-4 text-sm text-gray-500">or</span>
      <hr class="flex grow border-t border-gray-300" />
    </div>

    <button
      @click="
        () => {
          handleClear()
          handleGeoLocation()
        }
      "
      :disabled="loading"
      class="mb-6 w-full rounded bg-gray-200 py-2 text-gray-700 transition hover:bg-gray-300 disabled:opacity-50"
    >
      📍 Use my location
    </button>

    <p v-if="loading" class="py-4 text-center text-gray-500">Loading...</p>
    <p v-if="!weather && !loading" class="py-4 text-center text-gray-400">
      Enter a city or use your location.
    </p>

    <div
      v-if="weather && !loading"
      class="flex items-center justify-between gap-4 rounded-lg bg-blue-50 p-4"
    >
      <div>
        <h3 class="mb-2 text-xl font-semibold">{{ weather.city || 'Unknown city' }}</h3>
        <!-- Temperature -->
        <p class="text-4xl font-bold text-blue-600">
          {{ weather.temperature }}{{ weather.units.temperature }}
        </p>
      </div>
      <!-- Time and date -->
      <div class="flex flex-col items-center justify-center">
        <p class="text-xl font-bold text-gray-800">
          {{ dayjs.utc(weather.time).tz(timezone).format('LT') }}
        </p>
        <p class="mb-2 text-sm text-gray-500">
          {{ dayjs.utc(weather.time).tz(timezone).format('ll') }}
        </p>
        <p class="mt-2 text-center text-xs text-gray-600">
          <span class="font-semibold">Time is shown for your local timezone:</span> <br />
          <span class="font-mono text-gray-800">{{ timezone }}</span>
        </p>
      </div>
      <!-- Wind information -->
      <div>
        <WindCompass
          :windspeed="weather.windspeed"
          :winddirection="weather.winddirection"
          :units="weather.units.windspeed"
        />
      </div>
    </div>
  </div>
</template>
