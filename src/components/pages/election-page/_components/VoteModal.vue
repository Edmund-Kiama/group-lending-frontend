
<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl animate-modal-in">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-accent/30 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <i class="pi pi-check-square text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Cast Your Vote</h2>
              <p class="text-sm text-secondary">Select one candidate per position</p>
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
            <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <i class="pi pi-bars text-accent"></i>
            </div>
            <div class="flex-1">
              <p class="font-medium text-primary">{{ electionName }}</p>
              <p class="text-sm text-secondary">Voting in this election</p>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="loading" class="flex items-center justify-center py-12">
            <div class="text-center">
              <i class="pi pi-spin pi-spinner text-accent text-3xl mb-3"></i>
              <p class="text-secondary">Loading candidates...</p>
            </div>
          </div>

          <!-- Empty State - No Positions -->
          <div v-else-if="positions.length === 0" class="text-center py-12">
            <i class="pi pi-ban text-4xl text-secondary mb-3"></i>
            <p class="text-secondary">No positions available for voting</p>
          </div>

          <!-- Positions with Candidates -->
          <div v-else class="space-y-6">
            <div
              v-for="position in positions"
              :key="position._id"
              class="border border-secondary/20 rounded-xl overflow-hidden"
            >
              <!-- Position Header -->
              <div class="px-4 py-3 bg-muted/30 border-b border-secondary/20">
                <p class="font-medium text-primary">{{ position.position }}</p>
                <p v-if="position.description" class="text-sm text-secondary mt-1">{{ position.description }}</p>
              </div>

              <!-- Candidates List -->
              <div class="divide-y divide-secondary/10">
                <div
                  v-for="candidate in getCandidatesForPosition(position._id)"
                  :key="candidate._id"
                  @click="selectCandidate(position._id, candidate._id)"
                  class="px-4 py-3 cursor-pointer hover:bg-accent/5 transition-colors flex items-center gap-3"
                  :class="{ 'bg-accent/10': selectedCandidates[position._id] === candidate._id }"
                >
                  <div 
                    class="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors shrink-0"
                    :class="selectedCandidates[position._id] === candidate._id ? 'border-accent bg-accent' : 'border-secondary/30'"
                  >
                    <i v-if="selectedCandidates[position._id] === candidate._id" class="pi pi-check text-white text-xs"></i>
                  </div>
                  <Avatar
                    v-if="getCandidateAvatar(candidate)"
                    :avatar="getCandidateAvatar(candidate)"
                    :alt="getCandidateName(candidate)"
                    size="md"
                    class="rounded-full"
                  ></Avatar>
                  <img
                    v-else
                    :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(getCandidateName(candidate))}&background=7c3aed&color=fff`"
                    :alt="getCandidateName(candidate)"
                    class="w-10 h-10 rounded-full"
                  />
                  <div class="flex-1">
                    <p class="font-medium text-primary">{{ getCandidateName(candidate) }}</p>
                    <p class="text-sm text-secondary">{{ getCandidateEmail(candidate) }}</p>
                  </div>
                </div>

                <!-- No Candidates for Position -->
                <div v-if="getCandidatesForPosition(position._id).length === 0" class="px-4 py-6 text-center text-secondary">
                  <i class="pi pi-user text-2xl mb-2"></i>
                  <p>No candidates nominated for this position</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Vote Summary -->
          <div v-if="positions.length > 0" class="p-4 bg-accent/5 border border-accent/20 rounded-xl">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <i class="pi pi-info-circle text-accent"></i>
                <span class="text-sm text-primary">Your vote will be recorded for {{ votedPositionsCount }} position(s)</span>
              </div>
              <button
                v-if="Object.keys(selectedCandidates).length > 0"
                @click="clearAllVotes"
                class="text-sm text-accent hover:text-accent/80 underline"
              >
                Clear all votes
              </button>
            </div>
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
            @click="handleVote"
            :disabled="!canVote || loading"
            class="px-5 py-2.5 bg-accent hover:bg-accent/90 text-white rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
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
import type { Position, CandidateWithDetails, User } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  electionId: string
  electionName?: string
  positions: Position[]
  candidates: CandidateWithDetails[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'vote', data: { electionId: string; votes: { positionId: string; candidateId: string }[] }): void
}>()

// State - store selected candidate ID for each position
const selectedCandidates = reactive<Record<string, string>>({})

// Helper functions
const getUserId = (user: User | string | undefined): string | null => {
  if (!user) return null
  if (typeof user === 'string') return user
  return user._id || null
}

const getCandidateUserId = (candidate: CandidateWithDetails): string | null => {
  if (!candidate) return null
  if (candidate.userId && typeof candidate.userId === 'object') {
    return candidate.userId._id || null
  }
  return candidate.userId as string || null
}

const getCandidateName = (candidate: CandidateWithDetails): string => {
  if (!candidate) return 'Unknown'
  if (candidate.userId && typeof candidate.userId === 'object') {
    return candidate.userId.name || 'Unknown'
  }
  return 'Unknown'
}

const getCandidateEmail = (candidate: CandidateWithDetails): string => {
  if (!candidate) return ''
  if (candidate.userId && typeof candidate.userId === 'object') {
    return candidate.userId.email || ''
  }
  return ''
}

const getCandidateAvatar = (candidate: CandidateWithDetails): string | undefined => {
  if (!candidate) return undefined
  if (candidate.userId && typeof candidate.userId === 'object') {
    return candidate.userId.avatar
  }
  return undefined
}

// Get candidates for a specific position
const getCandidatesForPosition = (positionId: string): CandidateWithDetails[] => {
  return props.candidates.filter((c) => {
    // Check if candidate's positionId matches
    const candidatePositionId = c.positionId
    if (typeof candidatePositionId === 'object') {
      return candidatePositionId._id === positionId
    }
    return candidatePositionId === positionId
  })
}

// Select a candidate for a position
const selectCandidate = (positionId: string, candidateId: string) => {
  // Toggle: if already selected, deselect; otherwise select
  if (selectedCandidates[positionId] === candidateId) {
    delete selectedCandidates[positionId]
  } else {
    selectedCandidates[positionId] = candidateId
  }
}

// Count how many positions have votes
const votedPositionsCount = computed(() => {
  return Object.keys(selectedCandidates).length
})

// Check if can submit vote
const canVote = computed(() => {
  return (
    props.electionId &&
    Object.keys(selectedCandidates).length > 0
  )
})

// Clear all votes
const clearAllVotes = () => {
  Object.keys(selectedCandidates).forEach((key) => {
    delete selectedCandidates[key]
  })
}

// Handle vote submission
const handleVote = () => {
  if (!canVote.value || props.loading) return

  const votes = Object.entries(selectedCandidates).map(([positionId, candidateId]) => ({
    positionId,
    candidateId
  }))

  emit('vote', {
    electionId: props.electionId,
    votes
  })
}

// Close modal
const close = () => {
  if (props.loading) return
  resetForm()
  emit('close')
}

// Reset form
const resetForm = () => {
  Object.keys(selectedCandidates).forEach((key) => {
    delete selectedCandidates[key]
  })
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

