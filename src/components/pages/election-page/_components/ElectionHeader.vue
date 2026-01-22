<template>
  <div class="px-6 py-5 border-b border-secondary/20 bg-surface shrink-0">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-primary flex items-center gap-3">
          <i class="pi pi-check-square text-accent"></i>
          Elections
        </h1>
        <p class="text-secondary mt-1">Manage group elections and voting</p>
      </div>

      <!-- Stats Cards -->
      <div class="hidden md:flex items-center gap-4">
        <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
          <p class="text-sm text-secondary">Active</p>
          <p class="text-xl font-bold text-green-500">{{ activeCount }}</p>
        </div>
        <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
          <p class="text-sm text-secondary">Upcoming</p>
          <p class="text-xl font-bold text-blue-500">{{ upcomingCount }}</p>
        </div>
        <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
          <p class="text-sm text-secondary">Ended</p>
          <p class="text-xl font-bold text-gray-500">{{ endedCount }}</p>
        </div>
        <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
          <p class="text-sm text-secondary">Total Votes</p>
          <p class="text-xl font-bold text-accent">{{ totalVotes }}</p>
        </div>
      </div>

      <!-- Create Election Button -->
      <button
        v-if="!loading"
        @click="$emit('create-election')"
        class="px-4 py-3 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
      >
        <i class="pi pi-plus text-lg"></i>
        <span>New Election</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  activeCount: number
  upcomingCount: number
  endedCount: number
  totalVotes: number
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

defineEmits<{
  (e: 'create-election'): void
}>()
</script>

