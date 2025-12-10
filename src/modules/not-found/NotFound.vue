<script lang="ts">
export default {
  name: 'NotFound',
}
</script>

<template>
  <div>
    <h1>404 - Page Not Found</h1>
    <p>Sorry, the page you are looking for does not exist.</p>
    <router-link to="/" class="font-semibold text-blue-600 hover:text-blue-800"
      >Go to Home</router-link
    >
  </div>
</template>
