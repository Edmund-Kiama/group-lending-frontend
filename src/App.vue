<template>
  <RouterView />
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import { onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme.store'

const themeStore = useThemeStore()

onMounted(() => {
  // Use system preference as default (no localStorage)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  themeStore.isDark = prefersDark
  document.documentElement.classList.toggle('dark', prefersDark)
})
</script>

