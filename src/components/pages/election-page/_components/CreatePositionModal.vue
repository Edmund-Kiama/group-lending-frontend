<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden shadow-2xl animate-modal-in">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-secondary/20 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <i class="pi pi-tag text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Add Position</h2>
              <p class="text-sm text-secondary">Create a new position for this election</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="p-6 space-y-5">
          <!-- Position Name -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Position Name <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.position"
              type="text"
              required
              placeholder="e.g., President, Vice President, Secretary..."
              class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
              minlength="2"
              maxlength="30"
            />
            <p class="text-xs text-secondary mt-1">2-30 characters</p>
          </div>

          <!-- Election Info -->
          <div v-if="election" class="p-3 bg-surface rounded-xl border border-secondary/20">
            <p class="text-sm text-secondary">Creating position for:</p>
            <p class="font-medium text-primary">{{ (election.groupDetails as any)?.name || 'Unknown Group' }}</p>
            <p class="text-sm text-secondary mt-1">
              {{ formatDate(election.date_from) }} - {{ formatDate(election.date_to) }}
            </p>
          </div>
        </form>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            class="px-5 py-2.5 bg-background border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors"
          >
            Cancel
          </button>
          <button
            @click="handleSubmit"
            :disabled="!isFormValid || loading"
            class="px-5 py-2.5 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="loading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-plus"></i>
              Add Position
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import type { ElectionWithDetails, CreatePositionRequest } from '../../../../lib/typings/index.typings'

interface Props {
  isOpen: boolean
  election: ElectionWithDetails | null
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: CreatePositionRequest): void
}>()

// Form state
const form = reactive({
  position: ''
})

// Computed
const isFormValid = computed(() => {
  return form.position.trim().length >= 2 && form.position.trim().length <= 30
})

// Methods
const handleSubmit = () => {
  if (!isFormValid.value || !props.election) return

  const data: CreatePositionRequest = {
    position: form.position.trim(),
    electionId: props.election._id
  }

  emit('submit', data)
}

const close = () => {
  resetForm()
  emit('close')
}

const resetForm = () => {
  form.position = ''
}

const formatDate = (date: string | Date): string => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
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
</style>

