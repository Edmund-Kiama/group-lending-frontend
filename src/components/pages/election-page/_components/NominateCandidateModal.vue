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
              <i class="pi pi-user-plus text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Nominate Candidate</h2>
              <p class="text-sm text-secondary">Nominate a user for {{ positionName }}</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- User Selection -->
        <div class="p-6 space-y-4">
          <p class="text-sm text-secondary">Select a user to nominate:</p>
          
          <div 
            v-if="availableUsers.length > 0"
            class="p-3 bg-background rounded-xl border border-secondary/30 max-h-64 overflow-y-auto"
          >
            <div class="space-y-2">
              <label 
                v-for="user in availableUsers" 
                :key="user._id"
                class="flex items-center gap-3 p-2 rounded-lg hover:bg-primary/10 cursor-pointer transition-colors"
                :class="{ 'bg-accent/10': form.userId === user._id }"
              >
                <input
                  type="radio"
                  :value="user._id"
                  v-model="form.userId"
                  class="w-4 h-4 border-secondary/30 text-accent focus:ring-accent/50"
                />
                <img 
                  :src="user.avatar" 
                  :alt="user.name"
                  class="w-8 h-8 rounded-full object-cover"
                />
                <div class="flex-1">
                  <p class="text-sm text-primary">{{ user.name }}</p>
                  <p class="text-xs text-secondary">{{ user.email }}</p>
                </div>
                <span 
                  v-if="user.status"
                  class="w-2 h-2 rounded-full"
                  :class="{
                    'bg-green-500': user.status === 'online',
                    'bg-gray-500': user.status === 'offline',
                    'bg-yellow-500': user.status === 'away'
                  }"
                ></span>
              </label>
            </div>
          </div>
          
          <div v-else class="text-center py-8 text-secondary">
            <i class="pi pi-users text-4xl mb-2"></i>
            <p>No users available to nominate</p>
          </div>

          <!-- Selected User Preview -->
          <div 
            v-if="selectedUser"
            class="p-3 bg-surface rounded-xl border border-secondary/20 flex items-center gap-3"
          >
            <img 
              :src="selectedUser.avatar" 
              :alt="selectedUser.name"
              class="w-10 h-10 rounded-full object-cover"
            />
            <div class="flex-1">
              <p class="font-medium text-primary">{{ selectedUser.name }}</p>
              <p class="text-sm text-secondary">{{ selectedUser.email }}</p>
            </div>
            <span 
              class="px-2 py-1 rounded-full text-xs font-medium"
              :class="{
                'bg-green-100 text-green-700': selectedUser.status === 'online',
                'bg-gray-100 text-gray-700': selectedUser.status === 'offline',
                'bg-yellow-100 text-yellow-700': selectedUser.status === 'away'
              }"
            >
              {{ selectedUser.status }}
            </span>
          </div>
        </div>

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
              <i class="pi pi-check"></i>
              Nominate
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import type { User, NominateCandidateRequest } from '../../../../lib/typings/index.typings'

interface Props {
  isOpen: boolean
  positionId: string
  electionId: string
  positionName: string
  availableUsers: User[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: NominateCandidateRequest): void
}>()

// Form state
const form = reactive({
  userId: ''
})

// Computed
const selectedUser = computed(() => {
  return props.availableUsers.find(u => u._id === form.userId)
})

const isFormValid = computed(() => {
  return form.userId !== ''
})

// Methods
const handleSubmit = () => {
  if (!isFormValid.value) return

  const data: NominateCandidateRequest = {
    userId: form.userId,
    positionId: props.positionId,
    electionId: props.electionId
  }

  emit('submit', data)
}

const close = () => {
  resetForm()
  emit('close')
}

const resetForm = () => {
  form.userId = ''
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

