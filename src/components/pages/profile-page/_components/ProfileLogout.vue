<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-orange-500/20">
    <button 
      @click="emit('logout')"
      class="w-full px-4 py-3 border border-orange-500 text-orange-500 rounded-lg font-medium hover:bg-orange-500 hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2"
    >
      <i class="pi pi-sign-out"></i>
      Logout
    </button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'logout'): void
}>()
</script>

