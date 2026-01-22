<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
      <i class="pi pi-chart-line text-accent"></i>
      Activity Summary
    </h2>
    <div class="space-y-4">
      <div v-for="item in items" :key="item.label">
        <div class="flex justify-between text-sm mb-1">
          <span class="text-secondary">{{ item.label }}</span>
          <span class="text-primary font-medium">{{ item.value }}%</span>
        </div>
        <div class="w-full h-2 bg-background rounded-full overflow-hidden">
          <div 
            class="h-full rounded-full transition-all duration-500" 
            :class="item.color"
            :style="{ width: `${item.value}%` }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ActivityItem {
  label: string
  value: number
  color: string
}

interface Props {
  items: ActivityItem[]
}

defineProps<Props>()
</script>

