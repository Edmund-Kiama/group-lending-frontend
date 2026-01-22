<template>
  <div class="mt-6 text-center">
    <button 
      @click="emit('click')"
      class="px-6 py-3 bg-surface border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-2 mx-auto"
      :disabled="loading"
    >
      <i v-if="loading" class="pi pi-spin pi-spinner"></i>
      <span v-else>Load More</span>
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'click'): void
}>()
</script>

