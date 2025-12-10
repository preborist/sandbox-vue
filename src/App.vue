<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Toaster } from 'vue-sonner'

import { AppHeader } from './ui'
</script>

<template>
  <div className="h-dvh w-full bg-gray-100 font-sans text-gray-900">
    <AppHeader title="Welcome to My Vue App" />
    <main className="container mx-auto overflow-auto px-4 py-8 pt-20">
      <RouterView />
    </main>
  </div>
  <Toaster position="top-center" richColors />
</template>
