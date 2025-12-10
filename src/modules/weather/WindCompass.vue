<script setup lang="ts">
import { twMerge } from 'tailwind-merge'

import { Icons } from '@/ui'

interface Props {
  windspeed: number
  winddirection: number
  units: string
}

defineProps<Props>()

const NUM_MARKERS = 108
const markers = Array.from({ length: NUM_MARKERS })
</script>

<template>
  <div
    class="relative flex h-30 w-30 items-center justify-center overflow-hidden rounded-full bg-slate-800 text-white shadow-xl"
  >
    <!-- 1. Scale (108 markers) -->
    <div
      v-for="(_, index) in markers"
      :key="index"
      class="absolute h-full w-full"
      :style="{ transform: `rotate(${index * (360 / NUM_MARKERS)}deg)` }"
    >
      <div
        :class="
          twMerge(
            'absolute top-0 left-1/2 -translate-x-1/2 rounded-full bg-white opacity-40',
            index % (360 / 40) === 0 ? 'h-2 w-0.5' : 'h-1 w-px',
          )
        "
      />
    </div>

    <!-- 2. Letters of the cardinal directions (Compass) -->
    <!-- N (North - 0°) -->
    <span class="absolute top-2 left-1/2 -translate-x-1/2 text-sm font-semibold text-red-500"
      >N</span
    >
    <!-- E (East - 90°) -->
    <span class="absolute top-1/2 right-2 -translate-y-1/2 text-sm font-semibold text-slate-300"
      >E</span
    >
    <!-- S (South - 180°) -->
    <span class="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-semibold text-slate-300"
      >S</span
    >
    <!-- W (West - 270°) -->
    <span class="absolute top-1/2 left-2 -translate-y-1/2 text-sm font-semibold text-slate-300"
      >W</span
    >

    <!-- 3. Digital values (Center) -->
    <div class="absolute z-10 flex flex-col items-center">
      <span class="text-xl font-extrabold">{{ windspeed.toFixed(1) }}</span>
      <span class="text-sm font-light opacity-80">{{ units }}</span>
    </div>

    <!-- 4. Arrow (Wind direction) -->
    <div
      class="absolute z-20 origin-center transition-transform duration-500"
      :style="{ transform: `rotate(${winddirection - 180}deg)` }"
    >
      <Icons.North :size="24" class="-mt-15 text-white drop-shadow-lg" />
    </div>
  </div>
</template>
