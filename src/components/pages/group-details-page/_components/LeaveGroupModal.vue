<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-modal-in">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-orange-200 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <i class="pi pi-sign-out text-orange-600 text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Leave Group</h2>
              <p class="text-sm text-secondary">You will need to be invited to rejoin</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-surface hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Content -->
        <div class="p-6 space-y-5">
          <!-- Group Info -->
          <div 
            v-if="groupName"
            class="p-3 bg-surface rounded-xl border border-secondary/20 flex items-center gap-3"
          >
            <div class="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <i class="pi pi-users text-accent"></i>
            </div>
            <div class="flex-1">
              <p class="font-medium text-primary">{{ groupName }}</p>
              <p class="text-sm text-secondary">You are about to leave this group</p>
            </div>
          </div>

          <!-- Warning Message -->
          <div class="p-4 bg-orange-50 border border-orange-200 rounded-xl">
            <div class="flex items-start gap-3">
              <i class="pi pi-exclamation-circle text-orange-600 mt-0.5"></i>
              <div>
                <p class="font-medium text-orange-800 mb-1">Important</p>
                <p class="text-sm text-orange-700">
                  Are you sure you want to leave "{{ groupName }}"? You will no longer be able to see messages or participate in group activities. You will need to be invited again to rejoin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            :disabled="loading"
            class="px-5 py-2.5 bg-surface border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            @click="handleLeave"
            :disabled="loading"
            class="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="loading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-sign-out"></i>
              Leave Group
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { watch } from 'vue'

interface Props {
  isOpen: boolean
  groupId: string
  groupName?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'leave', data: { groupId: string }): void
}>()

// Methods
const handleLeave = () => {
  if (props.loading) return

  emit('leave', {
    groupId: props.groupId
  })
}

const close = () => {
  if (props.loading) return // Prevent closing while loading
  emit('close')
}

// Watch for modal open/close to reset state if needed
watch(() => props.isOpen, (isOpen) => {
  // Reset any local state here if modal has form inputs
})
</script>

<style scoped>
@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.animate-modal-in {
  animation: modalIn 0.2s ease-out;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(var(--color-secondary-rgb), 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(var(--color-secondary-rgb), 0.5);
}
</style>

