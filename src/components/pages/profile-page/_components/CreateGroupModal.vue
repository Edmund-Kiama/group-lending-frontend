<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl animate-modal-in flex flex-col">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-secondary/20 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <i class="pi pi-users text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Create Group</h2>
              <p class="text-sm text-secondary">Create a new group to collaborate</p>
            </div>
          </div>
          <button 
            @click="close"
            :disabled="loadingState"
            class="p-2 rounded-lg text-secondary hover:bg-surface hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Toast Notification -->
        <Transition name="toast">
          <div 
            v-if="toastState.show" 
            class="mx-6 mt-4 px-4 py-3 rounded-lg flex items-center gap-3"
            :class="toastState.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'"
          >
            <i :class="toastState.type === 'success' ? 'pi pi-check-circle' : 'pi pi-times-circle'"></i>
            <span>{{ toastState.message }}</span>
          </div>
        </Transition>

        <!-- Content -->
        <div class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Name Field -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Group Name <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Enter group name"
              class="w-full px-4 py-2.5 bg-surface border border-secondary/30 rounded-xl text-primary placeholder-secondary/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              :disabled="loadingState"
              required
              maxlength="30"
            />
            <p class="text-xs text-secondary mt-1">{{ form.name.length }}/30 characters</p>
          </div>

          <!-- Description Field -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Description <span class="text-secondary/50">(optional)</span>
            </label>
            <textarea
              v-model="form.description"
              placeholder="What is this group about..."
              rows="3"
              class="w-full px-4 py-2.5 bg-surface border border-secondary/30 rounded-xl text-primary placeholder-secondary/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
              :disabled="loadingState"
              maxlength="50"
            ></textarea>
            <p class="text-xs text-secondary mt-1">{{ form.description.length }}/50 characters</p>
          </div>

          <!-- Preview Section -->
          <div v-if="form.name" class="mt-4 p-4 bg-surface rounded-xl border border-secondary/20">
            <p class="text-sm text-secondary mb-2">Preview</p>
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <i class="pi pi-users text-accent"></i>
              </div>
              <div>
                <h3 class="font-semibold text-primary">{{ form.name || 'Group Name' }}</h3>
                <p class="text-sm text-secondary line-clamp-1">{{ form.description || 'No description provided' }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            :disabled="loadingState"
            class="px-5 py-2.5 bg-surface border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            @click="handleSubmit"
            :disabled="!isFormValid || loadingState"
            class="px-5 py-2.5 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="loadingState" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-plus"></i>
              Create Group
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'

interface Props {
  isOpen: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isOpen: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'created', data: CreateGroupFormData): void
}>()

interface CreateGroupFormData {
  name: string
  description: string
}

// Toast state - exposed for parent to control
const toastState = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Loading state - exposed for parent to control
const loadingState = ref(false)

// Form state
const form = reactive<CreateGroupFormData>({
  name: '',
  description: ''
})

// Watch for modal open/close to reset form
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    // Reset form when modal opens
    form.name = ''
    form.description = ''
    toastState.show = false
  }
})

// Form validation
const isFormValid = computed(() => {
  return form.name.trim().length > 0 && form.name.trim().length >= 2
})

// Show toast notification method (exposed for parent component)
const showToastMessage = (message: string, type: 'success' | 'error' = 'success') => {
  toastState.message = message
  toastState.type = type
  toastState.show = true
  setTimeout(() => {
    toastState.show = false
  }, 3000)
}

// Methods
const handleSubmit = () => {
  if (!isFormValid.value) {
    showToastMessage('Please enter a valid group name (at least 2 characters)', 'error')
    return
  }

  emit('created', {
    name: form.name.trim(),
    description: form.description.trim()
  })
}

const close = () => {
  if (!loadingState.value) {
    toastState.show = false
    emit('close')
  }
}

// Expose state and methods to parent
defineExpose({
  toastState,
  loadingState,
  showToastMessage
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

/* Toast transitions */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-10px);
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

/* Line clamp for description preview */
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

