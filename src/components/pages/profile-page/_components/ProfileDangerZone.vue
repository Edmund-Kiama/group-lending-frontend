<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-destructive/20">
    <h2 class="text-lg font-semibold text-destructive/80 mb-4 flex items-center gap-2">
      <i class="pi pi-exclamation-triangle"></i>
      Danger Zone
    </h2>
    <button 
      @click="emit('deleteAccount')"
      class="w-full px-4 py-3 border border-destructive text-destructive/80 rounded-lg font-medium hover:bg-destructive hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2"
    >
      <i class="pi pi-trash"></i>
      Delete Account
    </button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'deleteAccount'): void
}>()
</script>

