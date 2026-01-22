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
              <i class="pi pi-check-circle text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Cast Your Vote</h2>
              <p class="text-sm text-secondary">{{ positionName }}</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Content -->
        <div class="p-6 space-y-4">
          <p class="text-sm text-secondary">Select a candidate to vote for:</p>
          
          <!-- Candidates List -->
          <div class="space-y-3">
            <label
              v-for="candidate in candidates"
              :key="candidate._id"
              class="flex items-center gap-4 p-4 bg-surface rounded-xl border-2 cursor-pointer transition-all"
              :class="form.candidateId === candidate._id 
                ? 'border-accent bg-accent/5' 
                : 'border-secondary/20 hover:border-accent/30'"
            >
              <input
                type="radio"
                :value="candidate._id"
                v-model="form.candidateId"
                class="w-4 h-4 border-secondary/30 text-accent focus:ring-accent/50"
              />
              <img 
                :src="candidate.userDetails?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent((candidate.userDetails as any)?.name || 'User')}&background=random`" 
                :alt="(candidate.userDetails as any)?.name"
                class="w-12 h-12 rounded-full object-cover ring-2 ring-background"
              />
              <div class="flex-1">
                <p class="font-medium text-primary">{{ (candidate.userDetails as any)?.name || 'Unknown' }}</p>
                <p class="text-sm text-secondary">
                  <span v-if="(candidate.nominatedByDetails as any)?.name">
                    Nominated by {{ (candidate.nominatedByDetails as any)?.name }}
                  </span>
                </p>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-primary">{{ candidate.totalVotes || 0 }}</p>
                <p class="text-xs text-secondary">votes</p>
              </div>
            </label>
          </div>

          <!-- No Candidates -->
          <div v-if="candidates.length === 0" class="text-center py-8 text-secondary">
            <i class="pi pi-users text-4xl mb-2"></i>
            <p>No candidates available for this position</p>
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
              Submit Vote
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import type { CandidateWithDetails, VoteRequest } from '../../../../lib/typings/index.typings'

interface Props {
  isOpen: boolean
  positionId: string
  positionName: string
  electionId: string
  candidates: CandidateWithDetails[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: VoteRequest): void
}>()

// Form state
const form = reactive({
  candidateId: ''
})

// Computed
const isFormValid = computed(() => {
  return form.candidateId !== ''
})

// Methods
const handleSubmit = () => {
  if (!isFormValid.value) return

  const data: VoteRequest = {
    electionId: props.electionId,
    candidateId: form.candidateId,
    positionId: props.positionId
  }

  emit('submit', data)
}

const close = () => {
  resetForm()
  emit('close')
}

const resetForm = () => {
  form.candidateId = ''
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

