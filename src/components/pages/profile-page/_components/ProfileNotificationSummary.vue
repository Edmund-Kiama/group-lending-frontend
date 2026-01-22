<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
      <i class="pi pi-bell text-accent"></i>
      Notifications
    </h2>
    <div class="space-y-3">
      <div class="flex items-center justify-between p-3 bg-background rounded-lg">
        <span class="text-secondary flex items-center gap-2">
          <i class="pi pi-envelope"></i>
          Total
        </span>
        <span class="font-bold text-primary">{{ total }}</span>
      </div>
      <div class="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
        <span class="text-red-600 dark:text-red-400 flex items-center gap-2">
          <i class="pi pi-circle-fill text-xs"></i>
          Unread
        </span>
        <span class="font-bold text-red-600 dark:text-red-400">{{ unread }}</span>
      </div>
      <div class="flex items-center justify-between p-3 bg-background rounded-lg">
        <span class="text-secondary flex items-center gap-2">
          <i class="pi pi-check"></i>
          Read
        </span>
        <span class="font-bold text-primary">{{ read }}</span>
      </div>
    </div>
    <button 
      @click="emit('viewAll')"
      class="w-full mt-4 px-4 py-2 bg-accent/10 text-accent rounded-lg font-medium hover:bg-accent/20 transition-colors flex items-center justify-center gap-2"
    >
      <i class="pi pi-arrow-right"></i>
      View All
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  total: number
  unread: number
  read: number
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'viewAll'): void
}>()
</script>

