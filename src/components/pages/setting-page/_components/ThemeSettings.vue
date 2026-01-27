<template>
  <section class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
      <i class="pi pi-palette text-accent"></i>
      Theme Preferences
    </h2>
    
    <div class="space-y-6">
      <div class="flex items-center justify-between p-4 bg-background rounded-lg">
        <div class="flex items-center gap-3">
          <i :class="isDark ? 'pi pi-sun' : 'pi pi-moon'" class="text-accent text-xl"></i>
          <div>
            <p class="font-medium text-primary">{{ isDark ? 'Light Mode' : 'Dark Mode' }}</p>
            <p class="text-sm text-secondary">Switch between light and dark themes</p>
          </div>
        </div>
        <button 
          @click="emit('toggleTheme')"
          :disabled="isLoading"
          class="px-6 py-3 bg-accent/10 text-accent rounded-lg font-medium hover:bg-accent/20 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <i v-if="isLoading" class="pi pi-spin pi-spinner"></i>
          <i v-else :class="isDark ? 'pi pi-sun' : 'pi pi-moon'"></i>
          {{ isLoading ? 'Saving...' : 'Switch to ' + (isDark ? 'Light' : 'Dark') }}
        </button>
      </div>

      <div class="p-4 bg-background rounded-lg">
        <h4 class="text-sm font-medium text-primary mb-4">Accent Color</h4>
        <div class="flex gap-3">
          <button 
            v-for="color in accentColors" 
            :key="color.value"
            @click="selectColor(color.value)"
            :disabled="isLoading"
            class="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            :class="selectedColor === color.value ? 'ring-2 ring-offset-2 ring-primary' : ''"
            :style="{ backgroundColor: color.hex }"
            type="button"
          >
            <i v-if="selectedColor === color.value" class="pi pi-check text-white text-sm"></i>
          </button>
        </div>
      </div>

      <div class="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
        <div class="flex items-center gap-2 text-green-700 dark:text-green-400">
          <i class="pi pi-info-circle"></i>
          <span class="text-sm">Theme settings are saved automatically and will persist across sessions.</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  isDark: boolean
  selectedColor: string
  isLoading?: boolean
}

withDefaults(defineProps<Props>(), {
  isLoading: false
})

const emit = defineEmits<{
  (e: 'toggleTheme'): void
  (e: 'selectColor', value: string): void
}>()

const accentColors = [
  { value: 'purple', hex: '#8b5cf6' },
  { value: 'blue', hex: '#3b82f6' },
  { value: 'green', hex: '#10b981' },
  { value: 'orange', hex: '#f97316' },
  { value: 'red', hex: '#ef4444' },
  { value: 'pink', hex: '#ec4899' }
]

const selectColor = (color: string) => {
  emit('selectColor', color)
}
</script>

