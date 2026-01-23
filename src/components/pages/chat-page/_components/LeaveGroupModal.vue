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
        <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-orange-100 flex items-center justify-center">
          <i class="pi pi-sign-out text-orange-500 text-xl"></i>
        </div>

        <!-- Title -->
        <h3 class="text-lg font-semibold text-primary text-center mb-2">
          Leave Group
        </h3>

        <!-- Message -->
        <p class="text-secondary text-center mb-6">
          Are you sure you want to leave {{ groupName }}? You will no longer be able to access this group's chats and meetings.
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
            @click="$emit('confirm')"
            :disabled="displayLoading"
            class="flex-1 px-4 py-2.5 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <span v-if="displayLoading" class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
            <span>{{ displayLoading ? 'Leaving...' : 'Leave Group' }}</span>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  isOpen: boolean
  groupName?: string
  isLoading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false
})

const emit = defineEmits<{
  'close': []
  'confirm': []
}>()

const displayLoading = computed(() => props.isLoading)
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

