<script lang="ts" setup>
import { Icons } from '@/ui'

// --- Props ---
interface ModalProps {
  isOpen: boolean
  title: string
}
defineProps<ModalProps>()

// --- Emits ---
interface ModalEmits {
  (event: 'close'): void
}
const emit = defineEmits<ModalEmits>()

const onClose = () => {
  emit('close')
}
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/50 p-4 backdrop-blur-sm"
  >
    <div
      class="animate-fade-in-up max-h-[80vh] w-full max-w-md overflow-auto rounded-xl bg-white shadow-2xl"
    >
      <div class="flex items-center justify-between border-b bg-gray-50 p-4">
        <h3 class="text-lg font-bold text-gray-800">{{ title }}</h3>
        <button @click="onClose" class="text-gray-500 hover:text-gray-700">
          <Icons.Close size="24" />
        </button>
      </div>
      <div class="p-4">
        <slot />
      </div>
    </div>
  </div>
</template>
