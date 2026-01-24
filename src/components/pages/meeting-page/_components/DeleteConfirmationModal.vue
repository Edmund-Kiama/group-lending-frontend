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
          {{ title }}
        </h3>

        <!-- Message -->
        <p class="text-secondary text-center mb-6">
          {{ message }}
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
            :disabled="isLoading"
            class="flex-1 px-4 py-2.5 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <span v-if="isLoading" class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
            <span>{{ isLoading ? (isBulkDelete ? 'Deleting...' : 'Deleting...') : (isBulkDelete ? 'Delete All' : 'Delete') }}</span>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean
  title?: string
  message?: string
  isLoading?: boolean
  isBulkDelete?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Delete Meeting',
  message: 'Are you sure you want to delete this meeting? This action cannot be undone.',
  isLoading: false,
  isBulkDelete: false
})

const emit = defineEmits<{
  'close': []
  'confirm': []
}>()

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

