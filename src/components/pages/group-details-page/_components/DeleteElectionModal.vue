<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl animate-modal-in">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-red-200 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <i class="pi pi-exclamation-triangle text-red-600 text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Delete Election</h2>
              <p class="text-sm text-secondary">This action cannot be undone</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Modal Content -->
        <div class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Election Info -->
          <div 
            v-if="electionName"
            class="p-3 bg-surface rounded-xl border border-secondary/20 flex items-center gap-3"
          >
            <div class="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <i class="pi pi-bars text-purple-600"></i>
            </div>
            <div class="flex-1">
              <p class="font-medium text-primary">{{ electionName }}</p>
              <p class="text-sm text-secondary">Ending this election</p>
            </div>
          </div>

          <!-- Warning Message -->
          <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
            <div class="flex items-start gap-3">
              <i class="pi pi-exclamation-circle text-red-600 mt-0.5"></i>
              <div>
                <p class="font-medium text-red-800 mb-1">Warning</p>
                <p class="text-sm text-red-700">
                  You are about to delete this election early. All voting will be stopped immediately and results will be finalized. This action cannot be undone.
                </p>
              </div>
            </div>
          </div>

          <!-- Confirmation Text -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Type "DELETE" to confirm <span class="text-red-500">*</span>
            </label>
            <input
              v-model="confirmationText"
              type="text"
              required
              placeholder="Type DELETE"
              class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-colors"
              :class="{ 'border-red-500 focus:ring-red-500/50': confirmationText && confirmationText !== 'DELETE' }"
            />
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            :disabled="loading"
            class="px-5 py-2.5 bg-background border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            @click="handleEndElection"
            :disabled="!isValidConfirmation || loading"
            class="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="loading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-check"></i>
              Delete Election
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  isOpen: boolean
  electionId: string
  electionName?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'delete', data: { electionId: string }): void
}>()

// State
const confirmationText = ref('')

// Computed
const isValidConfirmation = computed(() => {
  return props.electionId && confirmationText.value === 'DELETE'
})

// Methods
const handleEndElection = () => {
  if (!isValidConfirmation.value || props.loading) return

  emit('delete', {
    electionId: props.electionId
  })
}

const close = () => {
  if (props.loading) return // Prevent closing while loading
  resetForm()
  emit('close')
}

const resetForm = () => {
  confirmationText.value = ''
}

// Watch for modal open/close
watch(() => props.isOpen, (isOpen) => {
  if (!isOpen) {
    resetForm()
  }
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

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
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

