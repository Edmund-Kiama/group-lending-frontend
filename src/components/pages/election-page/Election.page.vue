<template>
  <div class="h-screen bg-background flex flex-col overflow-hidden">
    <!-- Main Container -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Page Header -->
      <ElectionHeader
        :active-count="activeCount"
        :upcoming-count="upcomingCount"
        :ended-count="endedCount"
        :total-votes="totalVotes"
        :loading="loading"
        @create-election="openCreateModal"
      />

      <!-- Filters Section -->
      <div class="px-6 py-4 border-b border-secondary/10 bg-surface/50 shrink-0">
        <ElectionFilters
          :tabs="filterTabs"
          v-model:active-filter="activeFilter"
          v-model:search-query="searchQuery"
          v-model:view="view"
          :show-create-button="true"
          :show-view-toggle="true"
          search-placeholder="Search by group name..."
          @create-election="openCreateModal"
          @clear-filters="clearFilters"
        />
      </div>

      <!-- Elections Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center py-16">
          <div class="flex flex-col items-center gap-4">
            <i class="pi pi-spin pi-spinner text-4xl text-accent"></i>
            <p class="text-secondary">Loading elections...</p>
          </div>
        </div>

        <!-- Elections Grid/List -->
        <div v-else-if="filteredElections.length > 0">
          <!-- Grid View -->
          <div v-if="view === 'grid'" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <ElectionCard
              v-for="election in filteredElections"
              :key="election._id"
              :election="election"
              :show-action-button="true"
              action-label="View Details"
              action-icon="pi pi-eye"
              @click="openElectionDetail"
              @action="openElectionDetail"
            />
          </div>

          <!-- List View -->
          <div v-else class="space-y-3">
            <ElectionCard
              v-for="election in filteredElections"
              :key="election._id"
              :election="election"
              :show-action-button="true"
              action-label="View Details"
              action-icon="pi pi-eye"
              @click="openElectionDetail"
              @action="openElectionDetail"
            />
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="bg-surface rounded-xl p-12 shadow-sm border border-secondary/20 text-center max-w-lg mx-auto mt-8">
          <div class="w-20 h-20 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
            <i class="pi pi-check-square text-4xl text-secondary"></i>
          </div>
          <h3 class="text-xl font-semibold text-primary mb-2">No elections found</h3>
          <p class="text-secondary mb-6">
            {{ searchQuery || activeFilter !== 'all' 
              ? 'Try adjusting your filters or search query.'
              : 'Create your first election to get started!'
            }}
          </p>
          <button
            v-if="!searchQuery && activeFilter === 'all'"
            @click="openCreateModal"
            class="px-6 py-3 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 flex items-center gap-2 mx-auto"
          >
            <i class="pi pi-plus-circle"></i>
            Create Election
          </button>
          <button
            v-else
            @click="clearFilters"
            class="px-6 py-3 bg-surface border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent hover:text-accent transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>

    <!-- Create Election Modal -->
    <CreateElectionModal
      :is-open="isCreateModalOpen"
      :groups="availableGroups"
      :loading="creatingElection"
      @close="closeCreateModal"
      @submit="handleCreateElection"
    />

    <!-- Election Detail Modal -->
    <ElectionDetailModal
      :is-open="isDetailModalOpen"
      :election="selectedElection"
      :election-results="electionResults"
      :loading="loadingDetail || endingElection"
      @close="closeDetailModal"
      @add-position="openAddPositionModal"
      @vote="openVoteModal"
      @end-election="handleEndElection"
    />

    <!-- Create Position Modal -->
    <CreatePositionModal
      :is-open="isPositionModalOpen"
      :election="selectedElection"
      :loading="creatingPosition"
      @close="closePositionModal"
      @submit="handleCreatePosition"
    />

    <!-- Nominate Candidate Modal -->
    <NominateCandidateModal
      :is-open="isNominateModalOpen"
      :position-id="selectedPositionId"
      :election-id="selectedElection?._id || ''"
      :position-name="selectedPositionName"
      :available-users="availableUsers"
      :loading="nominatingCandidate"
      @close="closeNominateModal"
      @submit="handleNominateCandidate"
    />

    <!-- Vote Modal -->
    <VoteModal
      :is-open="isVoteModalOpen"
      :position-id="selectedPositionId"
      :position-name="selectedPositionName"
      :election-id="selectedElection?._id || ''"
      :candidates="selectedCandidates"
      :loading="castingVote"
      @close="closeVoteModal"
      @submit="handleCastVote"
    />

    <!-- Toast Notification -->
    <Transition name="toast">
      <div 
        v-if="toast.show" 
        class="fixed bottom-6 right-6 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50"
        :class="toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
      >
        <i :class="toast.type === 'success' ? 'pi pi-check-circle' : 'pi pi-times-circle'" class="text-xl"></i>
        <span class="font-medium">{{ toast.message }}</span>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted } from 'vue'
import type { 
  ElectionWithDetails, 
  Group, 
  User, 
  CreateElectionRequest,
  CreatePositionRequest,
  NominateCandidateRequest,
  VoteRequest,
  ElectionResultsResponse
} from '../../../lib/typings/index.typings'
import { electionMockAPI, mockGroups, mockUsers, currentUser } from '../../../lib/mockData'
import ElectionFilters from './_components/ElectionFilters.vue'
import ElectionCard from './_components/ElectionCard.vue'
import ElectionHeader from './_components/ElectionHeader.vue'
import CreateElectionModal from './_components/CreateElectionModal.vue'
import ElectionDetailModal from './_components/ElectionDetailModal.vue'
import CreatePositionModal from './_components/CreatePositionModal.vue'
import NominateCandidateModal from './_components/NominateCandidateModal.vue'
import VoteModal from './_components/VoteModal.vue'

// State
const loading = ref(true)
const elections = ref<ElectionWithDetails[]>([])
const searchQuery = ref('')
const activeFilter = ref('all')
const view = ref<'list' | 'grid'>('grid')

// Modal states
const isCreateModalOpen = ref(false)
const isDetailModalOpen = ref(false)
const isPositionModalOpen = ref(false)
const isNominateModalOpen = ref(false)
const isVoteModalOpen = ref(false)

const selectedElection = ref<ElectionWithDetails | null>(null)
const selectedPositionId = ref('')
const selectedPositionName = ref('')
const selectedCandidates = ref<any[]>([])

const creatingElection = ref(false)
const creatingPosition = ref(false)
const nominatingCandidate = ref(false)
const castingVote = ref(false)
const loadingDetail = ref(false)
const endingElection = ref(false)

const electionResults = ref<ElectionResultsResponse['data'] | null>(null)

// Toast state
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Mock data for groups and users
const availableGroups = ref<Group[]>(mockGroups as unknown as Group[])
const availableUsers = ref<User[]>(mockUsers.filter(u => u._id !== currentUser._id))

// Filter tabs
const filterTabs = computed(() => [
  { id: 'all', label: 'All', icon: 'pi pi-list', count: elections.value.length },
  { id: 'active', label: 'Active', icon: 'pi pi-check-circle', count: activeCount.value },
  { id: 'upcoming', label: 'Upcoming', icon: 'pi pi-clock', count: upcomingCount.value },
  { id: 'ended', label: 'Ended', icon: 'pi pi-lock', count: endedCount.value },
  { id: 'created', label: 'My Elections', icon: 'pi pi-user', count: myElectionsCount.value }
])

// Computed counts
const activeCount = computed(() => {
  return elections.value.filter(e => e.isActive).length
})

const upcomingCount = computed(() => {
  return elections.value.filter(e => e.isUpcoming).length
})

const endedCount = computed(() => {
  return elections.value.filter(e => e.isEnded).length
})

const myElectionsCount = computed(() => {
  return elections.value.filter(e => e.isCreator).length
})

const totalVotes = computed(() => {
  return elections.value.reduce((sum, e) => sum + (e.totalVotes || 0), 0)
})

// Filtered elections
const filteredElections = computed(() => {
  let result = [...elections.value]

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(election => {
      const groupName = (election.groupDetails as any)?.name?.toLowerCase() || ''
      return groupName.includes(query)
    })
  }

  // Apply category filter
  switch (activeFilter.value) {
    case 'active':
      result = result.filter(e => e.isActive)
      break
    case 'upcoming':
      result = result.filter(e => e.isUpcoming)
      break
    case 'ended':
      result = result.filter(e => e.isEnded)
      break
    case 'created':
      result = result.filter(e => e.isCreator)
      break
  }

  // Sort by date (newest first)
  result.sort((a, b) => {
    const dateA = new Date(a.createdAt as string).getTime()
    const dateB = new Date(b.createdAt as string).getTime()
    return dateB - dateA
  })

  return result
})

// Methods
const loadElections = async () => {
  loading.value = true
  try {
    elections.value = await electionMockAPI.getElections()
  } catch (error) {
    showToast('Failed to load elections', 'error')
  } finally {
    loading.value = false
  }
}

const openCreateModal = () => {
  isCreateModalOpen.value = true
}

const closeCreateModal = () => {
  isCreateModalOpen.value = false
}

const handleCreateElection = async (data: CreateElectionRequest) => {
  creatingElection.value = true
  try {
    await electionMockAPI.createElection(data)
    await loadElections()
    closeCreateModal()
    showToast('Election created successfully!', 'success')
  } catch (error) {
    showToast('Failed to create election', 'error')
  } finally {
    creatingElection.value = false
  }
}

const openElectionDetail = async (election: ElectionWithDetails) => {
  selectedElection.value = election
  isDetailModalOpen.value = true
  
  // Load results if election has ended
  if (election.isEnded || election.isActive) {
    loadingDetail.value = true
    try {
      electionResults.value = await electionMockAPI.getElectionResults(election._id)
    } catch (error) {
      console.error('Failed to load election results:', error)
    } finally {
      loadingDetail.value = false
    }
  }
}

const closeDetailModal = () => {
  isDetailModalOpen.value = false
  selectedElection.value = null
  electionResults.value = null
}

const handleEndElection = async (election: ElectionWithDetails) => {
  if (!confirm('Are you sure you want to end this election? This action cannot be undone.')) {
    return
  }
  
  endingElection.value = true
  try {
    await electionMockAPI.deleteElection(election._id)
    await loadElections()
    closeDetailModal()
    showToast('Election ended successfully', 'success')
  } catch (error) {
    showToast('Failed to end election', 'error')
  } finally {
    endingElection.value = false
  }
}

const openAddPositionModal = () => {
  isPositionModalOpen.value = true
}

const closePositionModal = () => {
  isPositionModalOpen.value = false
}

const handleCreatePosition = async (data: CreatePositionRequest) => {
  creatingPosition.value = true
  try {
    await electionMockAPI.createPosition(data)
    await loadElections()
    // Update selected election
    if (selectedElection.value?._id === data.electionId) {
      selectedElection.value = elections.value.find(e => e._id === data.electionId) || null
    }
    closePositionModal()
    showToast('Position created successfully!', 'success')
  } catch (error) {
    showToast('Failed to create position', 'error')
  } finally {
    creatingPosition.value = false
  }
}

const closeNominateModal = () => {
  isNominateModalOpen.value = false
  selectedPositionId.value = ''
  selectedPositionName.value = ''
}

const handleNominateCandidate = async (data: NominateCandidateRequest) => {
  nominatingCandidate.value = true
  try {
    await electionMockAPI.nominateCandidate(data)
    await loadElections()
    // Update selected election
    if (selectedElection.value?._id === data.electionId) {
      selectedElection.value = elections.value.find(e => e._id === data.electionId) || null
    }
    closeNominateModal()
    showToast('Candidate nominated successfully!', 'success')
  } catch (error) {
    showToast('Failed to nominate candidate', 'error')
  } finally {
    nominatingCandidate.value = false
  }
}

const openVoteModal = (data: { positionId: string; candidates: any[] }) => {
  selectedPositionId.value = data.positionId
  selectedCandidates.value = data.candidates
  const position = selectedElection.value?.positions?.find(p => p._id === data.positionId)
  selectedPositionName.value = position?.position || ''
  isVoteModalOpen.value = true
}

const closeVoteModal = () => {
  isVoteModalOpen.value = false
  selectedPositionId.value = ''
  selectedCandidates.value = []
}

const handleCastVote = async (data: VoteRequest) => {
  castingVote.value = true
  try {
    const result = await electionMockAPI.castVote(data)
    if (result.success) {
      showToast('Vote cast successfully!', 'success')
      closeVoteModal()
      // Refresh election data
      if (selectedElection.value) {
        await openElectionDetail(selectedElection.value)
      }
    } else {
      showToast(result.message, 'error')
    }
  } catch (error) {
    showToast('Failed to cast vote', 'error')
  } finally {
    castingVote.value = false
  }
}

const clearFilters = () => {
  searchQuery.value = ''
  activeFilter.value = 'all'
}

const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

// Lifecycle
onMounted(() => {
  loadElections()
})
</script>

<style scoped>
/* Smooth animations */
* {
  transition-property: background-color, border-color, color;
  transition-duration: 150ms;
  transition-timing-function: ease-in-out;
}

/* Toast transitions */
.toast-enter-active {
  animation: slideInRight 0.3s ease-out;
}

.toast-leave-active {
  animation: slideOutRight 0.3s ease-in;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideOutRight {
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(100px);
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(var(--color-secondary-rgb), 0.3);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(var(--color-secondary-rgb), 0.5);
}
</style>

