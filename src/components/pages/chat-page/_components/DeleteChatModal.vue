<template>
  <Transition name="modal">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="$emit('close')"
      ></div>

      <!-- Modal Content -->
      <div class="relative bg-popover rounded-xl shadow-xl w-full max-w-md p-6 border border-muted">
        <!-- Icon -->
        <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
          <i class="pi pi-trash text-red-500 text-xl"></i>
        </div>

        <!-- Title -->
        <h3 class="text-lg font-semibold text-primary text-center mb-2">
          Delete Chat
        </h3>

        <!-- Message -->
        <p class="text-secondary text-center mb-6">
          Are you sure you want to delete this chat? This action cannot be undone.
        </p>

        <!-- Buttons -->
        <div class="flex gap-3">
          <button
            @click="$emit('close')"
            class="flex-1 px-4 py-2.5 rounded-lg border border-muted text-primary font-medium hover:bg-secondary/50 transition-colors"
          >
            Cancel
          </button>
          <button
            @click="handleDelete"
            :disabled="isDeleting"
            class="flex-1 px-4 py-2.5 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <span v-if="isDeleting" class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
            <span>{{ isDeleting ? 'Deleting...' : 'Delete' }}</span>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  isOpen: boolean
  chatName?: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'close': []
  'confirm': []
}>()

const isDeleting = ref(false)

const handleDelete = () => {
  emit('confirm')
}
</script>

<style scoped>
.modal-enter-active {
  animation: modalFadeIn 0.2s ease-out;
}

.modal-leave-active {
  animation: modalFadeOut 0.2s ease-in;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes modalFadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
</style>

