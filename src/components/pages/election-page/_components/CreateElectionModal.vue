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
        <div class="px-6 py-4 border-b border-secondary/20 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <i class="pi pi-plus text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Create Election</h2>
              <p class="text-sm text-secondary">Set up a new election for your group</p>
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
        <form @submit.prevent="handleSubmit" class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Group Selection -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Group <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <select
                v-model="form.groupId"
                required
                class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors appearance-none cursor-pointer"
              >
                <option value="" disabled>Select a group</option>
                <option 
                  v-for="group in groups" 
                  :key="group._id" 
                  :value="group._id"
                  class="py-2"
                >
                  {{ group.name }}
                </option>
              </select>
              <i class="pi pi-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"></i>
            </div>
          </div>

          <!-- Selected Group Preview -->
          <div 
            v-if="selectedGroup"
            class="p-3 bg-surface rounded-xl border border-secondary/20 flex items-center gap-3"
          >
            <Avatar
              v-if="selectedGroup.avatar"
              :avatar="selectedGroup.avatar"
              :alt="selectedGroup.name"
              size="md"
              class="rounded-lg"
            ></Avatar>
            <img
              v-else
              :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(selectedGroup.name)}&background=random`"
              :alt="selectedGroup.name"
              class="w-10 h-10 rounded-lg"
            />
            <div class="flex-1">
              <p class="font-medium text-primary">{{ selectedGroup.name }}</p>
              <p v-if="selectedGroup.description" class="text-sm text-secondary line-clamp-1">
                {{ selectedGroup.description }}
              </p>
            </div>
          </div>

          <!-- Start Date -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Start Date & Time <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.date_from"
              type="datetime-local"
              required
              class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
            />
          </div>

          <!-- End Date -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              End Date & Time <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.date_to"
              type="datetime-local"
              required
              class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
            />
          </div>

          <!-- Date Validation -->
          <div 
            v-if="form.date_from && form.date_to && !isDateRangeValid"
            class="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800"
          >
            <p class="text-sm text-yellow-700 dark:text-yellow-400">
              <i class="pi pi-exclamation-triangle mr-2"></i>
              End date must be after start date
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
              <i class="pi pi-check"></i>
              Create Election
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import type { Group, CreateElectionRequest } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  groups: Group[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: CreateElectionRequest): void
}>()

// Form state
const form = reactive({
  groupId: '',
  date_from: '',
  date_to: ''
})

// Computed
const selectedGroup = computed(() => {
  return props.groups.find(g => g._id === form.groupId)
})

const isFormValid = computed(() => {
  return form.groupId && form.date_from && form.date_to && isDateRangeValid.value
})

const isDateRangeValid = computed(() => {
  if (!form.date_from || !form.date_to) return true
  return new Date(form.date_to) > new Date(form.date_from)
})

// Methods
const handleSubmit = () => {
  if (!isFormValid.value) return

  const data: CreateElectionRequest = {
    groupId: form.groupId,
    date_from: new Date(form.date_from).toISOString(),
    date_to: new Date(form.date_to).toISOString()
  }

  emit('submit', data)
}

const close = () => {
  resetForm()
  emit('close')
}

const resetForm = () => {
  form.groupId = ''
  form.date_from = ''
  form.date_to = ''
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

