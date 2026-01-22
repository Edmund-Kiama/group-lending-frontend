<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
      <i class="pi pi-bolt text-accent"></i>
      Quick Actions
    </h2>
    <div class="space-y-3">
      <button 
        v-for="action in actions" 
        :key="action.label"
        @click="emit('action', action.id)"
        class="w-full px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
        :class="action.class"
      >
        <i :class="action.icon"></i>
        {{ action.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface QuickAction {
  id: string
  label: string
  icon: string
  class: string
}

interface Props {
  actions: QuickAction[]
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'action', id: string): void
}>()
</script>

