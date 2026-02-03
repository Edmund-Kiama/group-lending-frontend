<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl animate-modal-in">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-secondary/20 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <i class="pi pi-check-square text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Election Details</h2>
              <p class="text-sm text-secondary">{{ groupName }}</p>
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
        <div class="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Loading State -->
          <div v-if="loading" class="flex justify-center py-16">
            <div class="flex flex-col items-center gap-4">
              <i class="pi pi-spin pi-spinner text-4xl text-accent"></i>
              <p class="text-secondary">Loading election details...</p>
            </div>
          </div>

          <!-- Election Content -->
          <template v-else>
          <!-- Status Badge -->
          <div class="flex justify-center mb-6">
            <span
              class="px-4 py-2 text-sm font-medium rounded-full flex items-center gap-2"
              :class="statusBadgeClass"
            >
              <i :class="statusIcon"></i>
              {{ statusLabel }}
            </span>
          </div>

          <!-- Election Info -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div class="p-4 bg-surface rounded-xl border border-secondary/20">
              <div class="flex items-center gap-2 text-secondary mb-2">
                <i class="pi pi-calendar"></i>
                <span class="text-sm">Start Date</span>
              </div>
              <p class="text-primary font-medium">{{ formattedDateFrom }}</p>
              <p class="text-sm text-secondary">{{ formattedTimeFrom }}</p>
            </div>
            <div class="p-4 bg-surface rounded-xl border border-secondary/20">
              <div class="flex items-center gap-2 text-secondary mb-2">
                <i class="pi pi-calendar"></i>
                <span class="text-sm">End Date</span>
              </div>
              <p class="text-primary font-medium">{{ formattedDateTo }}</p>
              <p class="text-sm text-secondary">{{ formattedTimeTo }}</p>
            </div>
            <div class="p-4 bg-surface rounded-xl border border-secondary/20">
              <div class="flex items-center gap-2 text-secondary mb-2">
                <i class="pi pi-chart-bar"></i>
                <span class="text-sm">Statistics</span>
              </div>
              <div class="flex justify-between mt-2">
                <div>
                  <p class="text-xl font-bold text-primary">{{ election?.totalCandidates || 0 }}</p>
                  <p class="text-xs text-secondary">Candidates</p>
                </div>
                <div>
                  <p class="text-xl font-bold text-accent">{{ election?.totalVotes || 0 }}</p>
                  <p class="text-xs text-secondary">Votes</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Creator Info -->
          <div class="p-4 bg-surface rounded-xl border border-secondary/20 mb-6">
            <div class="flex items-center gap-3">
              <Avatar
                v-if="creatorAvatarField"
                :avatar="creatorAvatarField"
                :alt="creatorName"
                size="md"
                class="rounded-full ring-2 ring-background"
              ></Avatar>
              <img
                v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(creatorName)}&background=random`"
                :alt="creatorName"
                class="w-10 h-10 rounded-full ring-2 ring-background"
              />
              <div>
                <p class="text-sm text-secondary">Created by</p>
                <p class="font-medium text-primary">{{ creatorName }}</p>
              </div>
            </div>
          </div>

          <!-- Tabs for Positions and Results -->
          <div class="border-b border-secondary/20 mb-4">
            <div class="flex gap-4">
              <button
                v-for="tab in tabs"
                :key="tab.id"
                @click="activeTab = tab.id"
                class="px-4 py-2 text-sm font-medium transition-colors relative"
                :class="activeTab === tab.id ? 'text-accent' : 'text-secondary hover:text-primary'"
              >
                {{ tab.label }}
                <span 
                  v-if="activeTab === tab.id"
                  class="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                ></span>
              </button>
            </div>
          </div>

          <!-- Positions Tab -->
          <div v-if="activeTab === 'positions'">
            <!-- Add Position Button (for election creator) -->
            <div v-if="election?.isCreator && election.status !== 'ended'" class="mb-4">
              <button
                @click="$emit('add-position')"
                class="px-4 py-2 bg-accent/10 text-accent hover:bg-accent/20 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
              >
                <i class="pi pi-plus"></i>
                Add Position
              </button>
            </div>

            <!-- Positions List -->
            <div v-if="election?.positions && election.positions.length > 0" class="space-y-4">
              <div 
                v-for="position in election.positions" 
                :key="position._id"
                class="p-4 bg-surface rounded-xl border border-secondary/20"
              >
                <div class="flex items-center justify-between mb-3">
                  <h4 class="font-semibold text-primary">{{ position.position }}</h4>
                  <span class="text-sm text-secondary">{{ position.totalCandidates || 0 }} candidates</span>
                </div>
                
                <!-- Candidates for this position -->
                <div v-if="position.candidates && position.candidates.length > 0" class="space-y-2 mt-3">
                  <div 
                    v-for="candidate in position.candidates" 
                    :key="candidate._id"
                    class="flex items-center justify-between p-3 bg-background rounded-lg border border-secondary/20"
                  >
                    <div class="flex items-center gap-3">
                      <Avatar
                        v-if="candidate.userDetails?.avatar"
                        :avatar="candidate.userDetails.avatar"
                        :alt="(candidate.userDetails as any)?.name || 'avatar'"
                        size="sm"
                        class="rounded-full"
                      ></Avatar>
                      <img
                        v-else
                        :src="`https://ui-avatars.com/api/?name=${encodeURIComponent((candidate.userDetails as any)?.name || 'User')}&background=random`"
                        :alt="(candidate.userDetails as any)?.name"
                        class="w-8 h-8 rounded-full"
                      />
                      <div>
                        <p class="text-sm font-medium text-primary">{{ (candidate.userDetails as any)?.name || 'Unknown' }}</p>
                        <p class="text-xs text-secondary">Nominated by {{ (candidate.nominatedByDetails as any)?.name || 'Unknown' }}</p>
                      </div>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-sm font-medium text-primary">{{ candidate.totalVotes || 0 }} votes</span>
                      <!-- Vote Button (for active elections) -->
                      <button
                        v-if="election.status === 'active' && canVoteForPosition(position._id) && !hasVotedForPosition(position._id)"
                        @click="$emit('vote', { positionId: position._id, candidates: position.candidates })"
                        class="px-3 py-1.5 bg-accent text-primary rounded-lg text-xs font-medium hover:bg-accent/90 transition-colors"
                      >
                        Vote
                      </button>
                      <span 
                        v-else-if="hasVotedForPosition(position._id)"
                        class="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs"
                      >
                        Voted
                      </span>
                    </div>
                  </div>
                </div>
                <p v-else class="text-sm text-secondary mt-2">No candidates yet</p>
              </div>
            </div>
            <div v-else class="text-center py-8 text-secondary">
              <i class="pi pi-inbox text-4xl mb-2"></i>
              <p>No positions created yet</p>
            </div>
          </div>

          <!-- Results Tab -->
          <div v-if="activeTab === 'results'">
            <ElectionResults
              v-if="election"
              :election="election"
              :results="electionResults || null"
            />
          </div>
          </template>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            class="px-5 py-2.5 bg-background border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors"
          >
            Close
          </button>
          <button
            v-if="election?.isCreator && election.status !== 'ended'"
            @click="$emit('delete-election', election)"
            :disabled="loading"
            class="px-5 py-2.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i v-if="loading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-stop-circle"></i>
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
import type { ElectionWithDetails } from '../../../../lib/typings/index.typings'
import type { ElectionResultsResponse } from '../../../../lib/typings/index.typings'
import ElectionResults from './ElectionResults.vue'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  election: ElectionWithDetails | null
  electionResults?: ElectionResultsResponse['data'] | null
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  electionResults: null
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'add-position'): void
  (e: 'vote', data: { positionId: string; candidates: any[] }): void
  (e: 'delete-election', election: ElectionWithDetails): void
  (e: 'view-candidate-results', candidate: any): void
}>()

// State
const activeTab = ref('positions')
const votedPositions = ref<Set<string>>(new Set())
console.log(props?.election?.group?.name)
// Computed
const groupName = computed(() => {

  const group = props.election?.group
  return (group as any)?.name || 'Unknown Group'
})

const creatorName = computed(() => {
  const creator = props.election?.created_by
  return (creator as any)?.name || 'Unknown'
})

const creatorAvatarField = computed(() => {
  const creator = props.election?.created_by
  return (creator as any)?.avatar || null
})

const creatorAvatar = computed(() => {
  const creator = props.election?.created_by
  return (creator as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(creatorName.value)}&background=random`
})

const statusLabel = computed(() => {
  if (!props.election) return ''
  const status = props.election.status || 'unknown'
  switch (status) {
    case 'active': return 'Active'
    case 'upcoming': return 'Upcoming'
    case 'ended': return 'Ended'
    default: return 'Unknown'
  }
})

console.log(props.election)

const statusIcon = computed(() => {
  if (!props.election) return 'pi pi-question'
  const status = props.election.status || 'unknown'
  switch (status) {
    case 'active': return 'pi pi-check-circle'
    case 'upcoming': return 'pi pi-clock'
    case 'ended': return 'pi pi-lock'
    default: return 'pi pi-question'
  }
})

const statusBadgeClass = computed(() => {
  if (!props.election) return ''
  const status = props.election.status || 'unknown'
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    case 'upcoming':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
    case 'ended':
      return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
  }
})

const formattedDateFrom = computed(() => {
  if (!props.election?.date_from) return '-'
  const date = new Date(props.election.date_from)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
})

const formattedTimeFrom = computed(() => {
  if (!props.election?.date_from) return '-'
  const date = new Date(props.election.date_from)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
})

const formattedDateTo = computed(() => {
  if (!props.election?.date_to) return '-'
  const date = new Date(props.election.date_to)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
})

const formattedTimeTo = computed(() => {
  if (!props.election?.date_to) return '-'
  const date = new Date(props.election.date_to)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
})

const tabs = computed(() => [
  { id: 'positions', label: 'Positions & Candidates' },
  { id: 'results', label: 'Results' }
])

// Methods
const close = () => {
  emit('close')
}

const canVoteForPosition = (positionId: string) => {
  // User can vote if election is active
  return props.election?.status === 'active'
}

const hasVotedForPosition = (positionId: string) => {
  return votedPositions.value.has(positionId)
}

// Watch for election changes to reset state
watch(() => props.election, () => {
  activeTab.value = 'positions'
  votedPositions.value = new Set()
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

