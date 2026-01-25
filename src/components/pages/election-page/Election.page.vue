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
        :loading="isLoading"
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

      <!-- Selection Toolbar -->
      <Transition name="slide-down">
        <div 
          v-if="selectedIds.size > 0" 
          class="px-6 py-3 bg-accent/10 border-y border-accent/20 mb-4 shrink-0"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <span class="text-sm font-medium text-primary">
                {{ selectedIds.size }} selected
              </span>
              <button 
                @click="selectAllVisible"
                class="text-sm text-secondary hover:text-primary transition-colors"
              >
                Select All Visible
              </button>
              <button 
                @click="clearSelection"
                class="text-sm text-secondary hover:text-primary transition-colors"
              >
                Clear Selection
              </button>
            </div>
            <div class="flex items-center gap-2">
              <button 
                v-if="canEndSelected"
                @click="openBulkEndElectionModal"
                class="px-3 py-1.5 text-sm rounded-lg bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 transition-colors"
                :disabled="isEndingMultiple"
              >
                <i class="pi pi-stop-circle mr-1"></i>
                {{ isEndingMultiple ? 'Ending...' : 'End Selected' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Elections Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- Loading State -->
        <div v-if="isLoading" class="flex justify-center py-16">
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
              :is-selected="selectedIds.has(election._id)"
              :show-selection="true"
              @click="openElectionDetail"
              @action="handleCardAction"
              @toggle-select="toggleSelect"
            />
          </div>

          <!-- List View -->
          <div v-else class="space-y-3">
            <ElectionCard
              v-for="election in filteredElections"
              :key="election._id"
              :election="election"
              :is-selected="selectedIds.has(election._id)"
              :show-selection="true"
              @click="openElectionDetail"
              @action="handleCardAction"
              @toggle-select="toggleSelect"
            />
          </div>

          <!-- Load More Button -->
          <div v-if="hasMoreElections" class="flex justify-center mt-8">
            <button
              @click="loadMore"
              :disabled="isLoadingMore"
              class="px-6 py-3 bg-surface border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent hover:text-accent transition-colors flex items-center gap-2"
            >
              <i v-if="isLoadingMore" class="pi pi-spin pi-spinner"></i>
              <i v-else class="pi pi-plus-circle"></i>
              {{ isLoadingMore ? 'Loading...' : 'Load More' }}
            </button>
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
      @end-election="openEndElectionModal"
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

    <!-- Single End Election Modal -->
    <EndElectionModal
      :is-open="isEndElectionModalOpen"
      :election-id="selectedElection?._id || ''"
      :election-name="(selectedElection?.group as any)?.name || ''"
      :loading="endingElection"
      @close="closeEndElectionModal"
      @end="handleEndElection"
    />

    <!-- Bulk End Election Confirmation Modal -->
    <ConfirmationModal
      :is-open="isBulkEndModalOpen"
      title="End Multiple Elections"
      :message="bulkEndConfirmationMessage"
      :is-loading="isEndingMultiple"
      @close="closeBulkEndModal"
      @confirm="handleBulkEndElection"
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
import { ref, computed, reactive, watch } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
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
import { useUserElections } from '../../../lib/apis/election/list-user-elections.api'
import { fetchElectionById } from '../../../lib/apis/election/get-election-by-id.api'
import { electionMockAPI } from '../../../lib/mockData'
import { useUserGroups } from '../../../lib/apis/group/list-user-groups.api'
import { useAuthStore } from '../../../stores/auth.store'
import { useEndMultipleElectionsMutation } from '../../../lib/apis/election/end-election.api'
import { debounce } from '../../../helper'
import ElectionFilters from './_components/ElectionFilters.vue'
import ElectionCard from './_components/ElectionCard.vue'
import ElectionHeader from './_components/ElectionHeader.vue'
import CreateElectionModal from './_components/CreateElectionModal.vue'
import ElectionDetailModal from './_components/ElectionDetailModal.vue'
import CreatePositionModal from './_components/CreatePositionModal.vue'
import NominateCandidateModal from './_components/NominateCandidateModal.vue'
import VoteModal from './_components/VoteModal.vue'
import EndElectionModal from '../group-details-page/_components/EndElectionModal.vue'
import ConfirmationModal from '../invites-page/_components/ConfirmationModal.vue'

// Query Client
const queryClient = useQueryClient()

// Auth store for current user
const authStore = useAuthStore()
const currentUser = authStore.getUser()
const currentUserId = currentUser._id

// State
const searchQuery = ref('')
const debouncedSearchQuery = ref('')
const activeFilter = ref('all')
const view = ref<'list' | 'grid'>('grid')
const currentPage = ref(1)
const electionsPerPage = 20

// Debounce the search query (500ms delay after user stops typing)
const updateDebouncedSearch = debounce((value: string) => {
  debouncedSearchQuery.value = value
}, 500)

// Watch for search query changes and update debounced version
watch(searchQuery, (newValue) => {
  updateDebouncedSearch(newValue)
})

// Modal states
const isCreateModalOpen = ref(false)
const isDetailModalOpen = ref(false)
const isPositionModalOpen = ref(false)
const isNominateModalOpen = ref(false)
const isVoteModalOpen = ref(false)
const isEndElectionModalOpen = ref(false)
const isBulkEndModalOpen = ref(false)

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
const isLoadingMore = ref(false)
const isEndingMultiple = ref(false)

const electionResults = ref<ElectionResultsResponse['data'] | null>(null)

// Selection state
const selectedIds = ref<Set<string>>(new Set())

// Toast state
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Bulk end confirmation message
const bulkEndConfirmationMessage = computed(() => {
  const count = selectedIds.value.size
  const electionNames = Array.from(selectedIds.value)
    .map(id => {
      const election = electionsData.value.find((e: ElectionWithDetails) => e._id === id)
      return (election?.group as any)?.name || 'Unknown Election'
    })
    .slice(0, 3) // Show first 3 names
    .join(', ')
  
  const moreText = count > 3 ? ` and ${count - 3} more` : ''
  
  return `Are you sure you want to end ${count} election(s)? This action will permanently stop all voting and cannot be undone.\n\nElections: ${electionNames}${moreText}`
})

// Check if an election can be ended (user is creator and not already ended)
const canElectionBeEnded = (election: ElectionWithDetails): boolean => {
  return election.isCreator && !election.isEnded
}

// Check if all selected elections can be ended
const canEndSelected = computed(() => {
  if (selectedIds.value.size === 0) return false
  
  return Array.from(selectedIds.value).every(id => {
    const election = electionsData.value.find((e: ElectionWithDetails) => e._id === id)
    return election ? canElectionBeEnded(election) : false
  })
})

// Get current filter params
function getCurrentFilters() {
  const filters: { status?: string; search?: string; page?: number; limit?: number } = {}

  if (activeFilter.value !== 'all') {
    filters.status = activeFilter.value
  }

  if (debouncedSearchQuery.value) {
    filters.search = debouncedSearchQuery.value
  }

  // Add pagination
  filters.page = currentPage.value
  filters.limit = electionsPerPage

  return filters
}

// Fetch elections with reactive filters
const { 
  data: responseData, 
  isLoading,
  refetch 
} = useUserElections(
  currentUserId,
  () => getCurrentFilters()
)

// Elections list from API
const electionsData = computed(() => {
  const data = responseData.value as any
  return data?.data || []
})

// Counts from API response
const countsData = computed(() => {
  const data = responseData.value as any
  return data?.counts || {}
})

// Pagination data
const paginationData = computed(() => {
  const data = responseData.value as any
  return data?.pagination || { page: 1, limit: 20, total: 0, pages: 0 }
})

// Has more elections
const hasMoreElections = computed(() => {
  return paginationData.value.page < paginationData.value.pages
})

// Computed counts for header
const activeCount = computed(() => {
  return countsData.value?.active || 0
})

const upcomingCount = computed(() => {
  return countsData.value?.upcoming || 0
})

const endedCount = computed(() => {
  return countsData.value?.ended || 0
})

const totalVotes = computed(() => {
  return electionsData.value.reduce((sum: number, e: ElectionWithDetails) => sum + (e.totalVotes || 0), 0)
})

// Filter tabs
const filterTabs = computed(() => {
  const c = countsData.value as any
  return [
    { id: 'all', label: 'All', icon: 'pi pi-list', count: c.all || c.total || 0 },
    { id: 'active', label: 'Active', icon: 'pi pi-check-circle', count: c.active || 0 },
    { id: 'upcoming', label: 'Upcoming', icon: 'pi pi-clock', count: c.upcoming || 0 },
    { id: 'ended', label: 'Ended', icon: 'pi pi-lock', count: c.ended || 0 },
    { id: 'created-by-me', label: 'My Elections', icon: 'pi pi-user', count: c.createdByMe || 0 }
  ]
})

// Filtered elections (for backward compatibility - client-side search if API search not used)
const filteredElections = computed(() => {
  let result = [...electionsData.value]

  // Apply search filter (client-side fallback if API search didn't work)
  if (debouncedSearchQuery.value && !responseData.value?.counts) {
    const query = debouncedSearchQuery.value.toLowerCase()
    result = result.filter((election: ElectionWithDetails) => {
      const groupName = (election.group as any)?.name?.toLowerCase() || ''
      return groupName.includes(query)
    })
  }

  return result
})

// Fetch user's groups for create modal
const { data: groupsData } = useUserGroups(currentUserId)

// Transform groups for the modal
const availableGroups = computed(() => {
  if (!groupsData.value) return []
  return groupsData.value.map((membership: any) => membership.group)
})

// Available users for nomination (fetched from group members - will be loaded by the modal)
const availableUsers = ref<User[]>([])

// Selection methods
const toggleSelect = (electionId: string) => {
  if (selectedIds.value.has(electionId)) {
    selectedIds.value.delete(electionId)
  } else {
    selectedIds.value.add(electionId)
  }
  // Trigger reactivity
  selectedIds.value = new Set(selectedIds.value)
}

const selectAllVisible = () => {
  filteredElections.value.forEach((election: ElectionWithDetails) => {
    selectedIds.value.add(election._id)
  })
  selectedIds.value = new Set(selectedIds.value)
}

const clearSelection = () => {
  selectedIds.value.clear()
  selectedIds.value = new Set()
}

// Load more elections
const loadMore = () => {
  if (isLoadingMore.value || !hasMoreElections.value) return
  
  isLoadingMore.value = true
  currentPage.value++
  
  queryClient.invalidateQueries({ queryKey: ['elections', 'user', currentUserId] }).then(() => {
    isLoadingMore.value = false
  }).catch(() => {
    isLoadingMore.value = false
  })
}

// Bulk end election mutation
const endMultipleElectionsMutation = useEndMultipleElectionsMutation()

// Bulk end election handler
const handleBulkEndElection = async () => {
  if (isEndingMultiple.value) return
  
  const ids = Array.from(selectedIds.value)
  isEndingMultiple.value = true
  
  try {
    await endMultipleElectionsMutation.mutateAsync(ids)
    selectedIds.value.clear()
    selectedIds.value = new Set()
    closeBulkEndModal()
    showToast(`${ids.length} election(s) ended successfully`, 'success')
    await loadElections()
  } catch (error: any) {
    showToast(error?.response?.data?.message || 'Failed to end elections', 'error')
  } finally {
    isEndingMultiple.value = false
  }
}

// Open bulk end modal
const openBulkEndElectionModal = () => {
  isBulkEndModalOpen.value = true
}

// Close bulk end modal
const closeBulkEndModal = () => {
  isBulkEndModalOpen.value = false
}

// Methods
const loadElections = async () => {
  currentPage.value = 1
  refetch()
}

const openCreateModal = () => {
  isCreateModalOpen.value = true
}

const closeCreateModal = () => {
  isCreateModalOpen.value = false
}

// Handle actions from election cards
const handleCardAction = async (action: string, election: ElectionWithDetails) => {
  switch (action) {
    case 'view-details':
      await openElectionDetail(election)
      break
    case 'cast-vote':
      // Open vote modal with first position and its candidates
      if (election.positions && election.positions.length > 0) {
        // For card-level voting, we need to fetch full election details first
        const fullElection = await fetchElectionById(election._id)
        if (fullElection && fullElection.positions && fullElection.positions.length > 0) {
          selectedElection.value = fullElection
          const position = fullElection.positions[0]
          selectedPositionId.value = position._id
          selectedPositionName.value = position.position
          selectedCandidates.value = position.candidates || []
          isVoteModalOpen.value = true
        }
      } else {
        showToast('No positions available for voting', 'error')
      }
      break
    case 'add-position':
      selectedElection.value = election
      isPositionModalOpen.value = true
      break
    case 'nominate':
      // Open nominate modal with first position
      if (election.positions && election.positions.length > 0) {
        const fullElection = await fetchElectionById(election._id)
        if (fullElection) {
          selectedElection.value = fullElection
          const position = fullElection.positions[0]
          selectedPositionId.value = position._id
          selectedPositionName.value = position.position
          isNominateModalOpen.value = true
        }
      } else {
        showToast('No positions available for nomination', 'error')
      }
      break
    case 'end-election':
      selectedElection.value = election
      isEndElectionModalOpen.value = true
      break
    default:
      console.warn('Unknown action:', action)
  }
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
  loadingDetail.value = true
  isDetailModalOpen.value = true
  
  try {
    // Fetch full election details with positions, candidates, and vote counts
    const fullElection = await fetchElectionById(election._id)
    if (fullElection) {
      selectedElection.value = fullElection
      // The getElectionById API already includes:
      // - positions with candidates
      // - vote counts per candidate
      // - totalCandidates and totalVotes
      // So we don't need a separate call for results
      electionResults.value = null // Not needed anymore
    }
  } catch (error) {
    console.error('Failed to load election details:', error)
    showToast('Failed to load election details', 'error')
    closeDetailModal()
  } finally {
    loadingDetail.value = false
  }
}

const closeDetailModal = () => {
  isDetailModalOpen.value = false
  selectedElection.value = null
  electionResults.value = null
}

const handleEndElection = async (data: { electionId: string }) => {
  endingElection.value = true
  try {
    await electionMockAPI.deleteElection(data.electionId)
    await loadElections()
    closeEndElectionModal()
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

const openEndElectionModal = (election: ElectionWithDetails) => {
  selectedElection.value = election
  isEndElectionModalOpen.value = true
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
      selectedElection.value = electionsData.value.find((e: ElectionWithDetails) => e._id === data.electionId) || null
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
      selectedElection.value = electionsData.value.find((e: ElectionWithDetails) => e._id === data.electionId) || null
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

const closeEndElectionModal = () => {
  isEndElectionModalOpen.value = false
  selectedElection.value = null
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
  debouncedSearchQuery.value = ''
  activeFilter.value = 'all'
  currentPage.value = 1
}

const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

// Watch for filter changes to refetch and clear selection
watch([activeFilter, debouncedSearchQuery], () => {
  currentPage.value = 1
  refetch()
  clearSelection()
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

/* Slide down transitions */
.slide-down-enter-active {
  animation: slideDown 0.3s ease-out;
}

.slide-down-leave-active {
  animation: slideUp 0.3s ease-in;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-20px);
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

