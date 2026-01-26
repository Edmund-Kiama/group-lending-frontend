<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
      <i class="pi pi-chart-line text-accent"></i>
      Activity Summary
    </h2>
    <div class="space-y-4">
      <div v-for="item in items" :key="item.label" class="relative">
        <div class="flex justify-between items-center mb-1">
          <span class="text-secondary text-sm">{{ item.label }}</span>
          <div class="flex items-center gap-2">
            <span class="text-primary font-medium">{{ item.value }}%</span>
            <button 
              @click="toggleBreakdown(item.label)"
              class="p-1 rounded-full hover:bg-background/50 transition-colors"
              :class="{ 'text-accent': expandedItem === item.label }"
              title="Show breakdown"
            >
              <i :class="expandedItem === item.label ? 'pi pi-chevron-up' : 'pi pi-chevron-down'"></i>
            </button>
          </div>
        </div>
        <div class="w-full h-2 bg-background rounded-full overflow-hidden">
          <div 
            class="h-full rounded-full transition-all duration-500" 
            :class="item.color"
            :style="{ width: `${item.value}%` }"
          ></div>
        </div>
        <!-- Expandable breakdown -->
        <Transition
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition-all duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div 
            v-if="expandedItem === item.label && item.breakdown" 
            class="mt-2 p-3 bg-background/50 rounded-lg text-xs text-secondary"
          >
            <div class="font-medium text-primary mb-1">Calculation Breakdown:</div>
            {{ item.breakdown }}
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface ActivityItem {
  label: string
  value: number
  color: string
  breakdown?: string
}

interface Props {
  items: ActivityItem[]
}

defineProps<Props>()

const expandedItem = ref<string | null>(null)

const toggleBreakdown = (label: string) => {
  expandedItem.value = expandedItem.value === label ? null : label
}
</script>

