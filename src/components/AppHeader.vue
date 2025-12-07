<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <header class="header">
    <h1>{{ title }}</h1>
  </header>
</template>

<style scoped>
.header {
  background-color: #f8f8f8;
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

h1 {
  color: #333;
  margin: 0;
}
</style>
