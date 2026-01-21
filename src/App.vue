<template>
    <div class="flex w-full h-screen">
    <MiniNav v-if="showSidebar" class="h-full shrink-0 sticky top-0" />
    <div class="flex-1 h-full overflow-hidden">
      <RouterView class="h-full overflow-y-auto" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import { computed, onMounted, watch } from 'vue'
import { useThemeStore } from '@/stores/theme.store'
import MiniNav from '@/components/MiniNav.vue' 

const themeStore = useThemeStore()
const route = useRoute()

// Hide sidebar on auth pages
const authRoutes = ['Login', 'Signup', 'ResetPassword']
const showSidebar = computed(() => {
  const currentName = route.name?.toString()
  return currentName ? !authRoutes.includes(currentName) : true
})

onMounted(() => {
  // Use system preference as default (no localStorage)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  themeStore.isDark = prefersDark
  document.documentElement.classList.toggle('dark', prefersDark)
})

watch(
  () => themeStore.isDark,
  (isDark) => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  },
  { immediate: true } 
)
</script>

