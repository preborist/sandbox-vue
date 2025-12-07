<script setup lang="ts">
import { RouterLink } from 'vue-router'
defineProps<{ title: string }>()
</script>

<template>
  <header class="fixed top-0 right-0 left-0 z-50 bg-slate-800 text-white shadow-md">
    <div className="container mx-auto flex items-center justify-between px-4 py-4">
      <h1 className="text-xl font-bold">{{ title }}</h1>
      <nav className="flex gap-6">
        <RouterLink to="/" class="hover:text-blue-300" active-class="font-bold text-blue-400"
          >Stopwatch</RouterLink
        >
        <!-- <NavLink to="/" className="{({" isActive })="">
          (isActive ? 'font-bold text-blue-400' : 'hover:text-blue-300')} end> Stopwatch
        </NavLink>
        <NavLink to="/weather" className="{({" isActive })="">
          (isActive ? 'font-bold text-blue-400' : 'hover:text-blue-300')}> Weather
        </NavLink>
        <NavLink to="/planner" className="{({" isActive })="">
          (isActive ? 'font-bold text-blue-400' : 'hover:text-blue-300')}> Planner
        </NavLink> -->
      </nav>
    </div>
  </header>
</template>
