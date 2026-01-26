<template>
  <div class="flex items-center gap-3">
    <!-- Notifications Button -->
    <button 
      @click="emit('goToNotifications')"
      class="p-3 bg-background border border-secondary/20 hover:border-accent/40 rounded-lg text-primary hover:text-accent transition-colors shadow-sm relative"
      title="Notifications"
    >
      <i class="pi pi-bell text-xl"></i>
      <span v-if="unreadNotifications > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
        {{ unreadNotifications > 99 ? '99+' : unreadNotifications }}
      </span>
    </button>
    
    <!-- Theme Toggle Button -->
    <button 
      @click="emit('toggleTheme')"
      class="p-3 bg-background border border-secondary/20 hover:border-accent/40 rounded-lg text-primary hover:text-accent transition-colors shadow-sm"
      :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    >
      <i :class="isDark ? 'pi pi-sun' : 'pi pi-moon'" class="text-xl"></i>
    </button>
    
    <!-- Settings Button -->
    <button 
      @click="emit('goToSettings')"
      class="p-3 bg-background border border-secondary/20 hover:border-accent/40 rounded-lg text-primary hover:text-accent transition-colors shadow-sm"
      title="Settings"
    >
      <i class="pi pi-cog text-xl"></i>
    </button>
    
    <!-- Edit Profile Button -->
    <button 
      @click="emit('editProfile')"
      class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2 shadow-md"
    >
      <i class="pi pi-pencil"></i>
      Edit Profile
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  isDark: boolean
  unreadNotifications: number
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'goToNotifications'): void
  (e: 'toggleTheme'): void
  (e: 'goToSettings'): void
  (e: 'editProfile'): void
}>()
</script>

