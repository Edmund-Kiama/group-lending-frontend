<template>
  <Transition name="toast">
    <div 
      v-if="show" 
      class="fixed bottom-6 right-6 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300"
      :class="toastClass"
    >
      <i :class="toastIcon"></i>
      <span>{{ message }}</span>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  show: boolean
  message: string
  type?: 'success' | 'error'
}

withDefaults(defineProps<Props>(), {
  type: 'success'
})

const toastClass = computed(() => {
  return props.type === 'success' 
    ? 'bg-green-500 text-white' 
    : 'bg-red-500 text-white'
})

const toastIcon = computed(() => {
  return props.type === 'success' 
    ? 'pi pi-check-circle text-lg' 
    : 'pi pi-times-circle text-lg'
})
</script>

<style scoped>
/* Toast animation */
.fixed.bottom-6.right-6 {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Transition styles */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>

