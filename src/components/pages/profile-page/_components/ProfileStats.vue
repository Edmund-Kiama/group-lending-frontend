<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
      <i class="pi pi-chart-bar text-accent"></i>
      {{ title }}
    </h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <template v-for="stat in stats" :key="stat.label">
        <div 
          @click="emit('click', stat)"
          class="p-4 bg-background rounded-lg hover:bg-secondary/10 transition-colors cursor-pointer text-center"
        >
          <i :class="[stat.icon, 'text-2xl mb-2 text-accent']"></i>
          <p class="text-2xl font-bold text-primary">{{ stat.value }}</p>
          <p class="text-sm text-secondary">{{ stat.label }}</p>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
interface StatItem {
  icon: string
  label: string
  value: number | string
}

interface Props {
  title: string
  stats: StatItem[]
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'click', stat: StatItem): void
}>()
</script>

