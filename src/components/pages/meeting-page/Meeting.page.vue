<template>
  <div class="h-screen bg-background flex flex-col overflow-hidden">
    <!-- Main Container -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Page Header -->
      <div class="px-6 py-5 border-b border-secondary/20 bg-surface shrink-0">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-primary flex items-center gap-3">
              <i class="pi pi-calendar text-accent"></i>
              Meetings
            </h1>
            <p class="text-secondary mt-1">Manage your group meetings and invitations</p>
          </div>

          <!-- Stats Cards -->
          <div class="hidden md:flex items-center gap-4">
            <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
              <p class="text-sm text-secondary">Upcoming</p>
              <p class="text-xl font-bold text-primary">{{ countsData?.upcoming || 0 }}</p>
            </div>
            <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
              <p class="text-sm text-secondary">Pending</p>
              <p class="text-xl font-bold text-yellow-500">{{ pendingCount }}</p>
            </div>
            <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
              <p class="text-sm text-secondary">Past</p>
              <p class="text-xl font-bold text-secondary">{{ countsData?.past || 0 }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters Section -->
      <div class="px-6 py-4 border-b border-secondary/10 bg-surface/50 shrink-0">
        <MeetingFilters
          :tabs="filterTabs"
          v-model:active-filter="activeFilter"
          v-model:search-query="searchQuery"
          v-model:view="view"
            :loading="isLoading"
          :show-create-button="true"
          :show-view-toggle="true"
          search-placeholder="Search by location or group..."
          @create-meeting="openCreateModal"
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
                @click="deleteSelected"
                class="px-3 py-1.5 text-sm rounded-lg bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 transition-colors"
                :disabled="isDeletingMultiple"
              >
                <i class="pi pi-trash mr-1"></i>
                {{ isDeletingMultiple ? 'Deleting...' : 'Delete Selected' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Meetings Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- Loading State -->
        <div v-if="isLoading" class="flex justify-center py-16">
          <div class="flex flex-col items-center gap-4">
            <i class="pi pi-spin pi-spinner text-4xl text-accent"></i>
            <p class="text-secondary">Loading meetings...</p>
          </div>
        </div>

        <!-- Meetings Grid/List -->
        <div v-else-if="filteredMeetings.length > 0">
          <!-- Grid View -->
          <div v-if="view === 'grid'" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <MeetingCard
              v-for="meeting in filteredMeetings"
              :key="meeting._id"
              :meeting="meeting"
              :is-selected="selectedIds.has(meeting._id)"
              :show-selection="true"
              :show-action-button="true"
              :show-delete-button="meeting.isCreator"
              action-label="View Details"
              action-icon="pi pi-eye"
              @click="openMeetingDetail"
              @action="openMeetingDetail"
              @delete="handleDeleteMeeting"
              @toggle-select="toggleSelect"
            />
          </div>

          <!-- List View -->
          <div v-else class="space-y-3">
            <MeetingCard
              v-for="meeting in filteredMeetings"
              :key="meeting._id"
              :meeting="meeting"
              :is-selected="selectedIds.has(meeting._id)"
              :show-selection="true"
              :show-action-button="true"
              :show-delete-button="meeting.isCreator"
              action-label="View Details"
              action-icon="pi pi-eye"
              @click="openMeetingDetail"
              @action="openMeetingDetail"
              @delete="handleDeleteMeeting"
              @toggle-select="toggleSelect"
            />
          </div>

          <!-- Load More Button -->
          <div v-if="hasMoreMeetings" class="flex justify-center mt-8">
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
            <i class="pi pi-calendar text-4xl text-secondary"></i>
          </div>
          <h3 class="text-xl font-semibold text-primary mb-2">No meetings found</h3>
          <p class="text-secondary mb-6">
            {{ searchQuery || activeFilter !== 'all' 
              ? 'Try adjusting your filters or search query.'
              : 'Create your first meeting to get started!'
            }}
          </p>
          <button
            v-if="!searchQuery && activeFilter === 'all'"
            @click="openCreateModal"
            class="px-6 py-3 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 flex items-center gap-2 mx-auto"
          >
            <i class="pi pi-plus-circle"></i>
            Create Meeting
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

    <!-- Create Meeting Modal -->
    <CreateMeetingModal
      :is-open="isCreateModalOpen"
      :groups="availableGroups"
      :loading="creatingMeeting"
      @close="closeCreateModal"
      @submit="handleCreateMeeting"
    />

    <!-- Meeting Detail Modal -->
    <MeetingDetailModal
      :is-open="isDetailModalOpen"
      :meeting="selectedMeeting"
      :loading="responding.value"
      @close="closeDetailModal"
      @respond="handleRespondToMeeting"
      @edit="handleEditMeeting"
      @delete="handleDeleteMeeting"
    />

    <!-- Delete Confirmation Modal -->
    <DeleteConfirmationModal
      :is-open="isDeleteModalOpen"
      title="Delete Meeting"
      :message="deleteConfirmationMessage"
      :is-loading="deleteMeetingMutation.isPending.value"
      @close="closeDeleteModal"
      @confirm="handleConfirmDelete"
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
import { useUserMeetings, deleteMeeting, deleteMultipleMeetings } from '../../../lib/apis/meeting/list-user-meetings.api'
import { useCreateMeetingMutation } from '../../../lib/apis/meeting/create-meeting.api'
import { useUserGroups } from '../../../lib/apis/group/list-user-groups.api'
import type { MeetingWithDetails, Group, User, MeetingTime, ObjectId } from '../../../lib/typings/index.typings'
import { useAuthStore } from '../../../stores/auth.store'
import { debounce } from '../../../helper'
import MeetingFilters from './_components/MeetingFilters.vue'
import MeetingCard from './_components/MeetingCard.vue'
import CreateMeetingModal from './_components/CreateMeetingModal.vue'
import MeetingDetailModal from './_components/MeetingDetailModal.vue'
import DeleteConfirmationModal from './_components/DeleteConfirmationModal.vue'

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
const meetingsPerPage = 20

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
const isDeleteModalOpen = ref(false)
const selectedMeeting = ref<MeetingWithDetails | null>(null)
const meetingToDelete = ref<MeetingWithDetails | null>(null)
const creatingMeeting = ref(false)
const responding = reactive({ value: false })

// Selection state
const selectedIds = ref<Set<string>>(new Set())
const isDeletingMultiple = ref(false)

// Toast state
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Delete confirmation message
const deleteConfirmationMessage = computed(() => {
  if (meetingToDelete.value) {
    return `Are you sure you want to delete the meeting at "${meetingToDelete.value.location}"? This action cannot be undone.`
  }
  return 'Are you sure you want to delete this meeting? This action cannot be undone.'
})

// Mock data for groups and users (for create modal)
const availableGroups = ref<Group[]>([])

// Fetch user's groups for create modal
const { data: groupsData } = useUserGroups(currentUserId)

watch(groupsData, (newGroups) => {
  if (newGroups) {
    // Transform UserGroupMembership[] to Group[] by extracting the nested group property
    availableGroups.value = newGroups.map(membership => membership.group)
  }
})

// Get current filter params
function getCurrentFilters() {
  const filters: { status?: string; search?: string; page?: number; limit?: number } = {}

  if (debouncedSearchQuery.value) {
    filters.search = debouncedSearchQuery.value
  }

  if (activeFilter.value !== 'all') {
    filters.status = activeFilter.value
  }

  // Add pagination
  filters.page = currentPage.value
  filters.limit = meetingsPerPage

  return filters
}

// Fetch meetings with reactive filters
const { 
  data: responseData, 
  isLoading,
  refetch
} = useUserMeetings(
  currentUserId,
  () => getCurrentFilters()
)

// Meetings list from API
const meetingsData = computed(() => {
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

// Has more meetings
const hasMoreMeetings = computed(() => {
  return paginationData.value.page < paginationData.value.pages
})

// Loading more state
const isLoadingMore = ref(false)

// Pending count (meetings where user hasn't responded)
const pendingCount = computed(() => {
  return meetingsData.value.filter((m: MeetingWithDetails) => m.userResponse === 'pending').length
})

// Filter tabs
const filterTabs = computed(() => {
  const c = countsData.value as any
  return [
    { id: 'all', label: 'All', icon: 'pi pi-list', count: c.total || 0 },
    { id: 'upcoming', label: 'Upcoming', icon: 'pi pi-calendar', count: c.upcoming || 0 },
    { id: 'past', label: 'Past', icon: 'pi pi-history', count: c.past || 0 },
    { id: 'my-invitations', label: 'My Invitations', icon: 'pi pi-envelope', count: c.myInvitations || 0 },
    { id: 'created-by-me', label: 'Created by Me', icon: 'pi pi-star', count: c.createdByMe || 0 }
  ]
})

// Filtered meetings
const filteredMeetings = computed(() => {
  let result = [...meetingsData.value]

  // Apply search filter
  if (debouncedSearchQuery.value) {
    const query = debouncedSearchQuery.value.toLowerCase()
    result = result.filter((m: MeetingWithDetails) =>
      m.location.toLowerCase().includes(query) ||
      (m.groupId as any)?.name?.toLowerCase().includes(query)
    )
  }

  // Apply category filter
  const now = new Date()
  switch (activeFilter.value) {
    case 'upcoming':
      result = result.filter((m: MeetingWithDetails) => new Date(m.time.from as string) > now)
      break
    case 'past':
      result = result.filter((m: MeetingWithDetails) => new Date(m.time.to as string) < now)
      break
    case 'my-invitations':
      result = result.filter((m: MeetingWithDetails) => 
        m.userResponse && ['pending', 'accepted', 'declined'].includes(m.userResponse) && !m.isCreator
      )
      break
    case 'created-by-me':
      result = result.filter((m: MeetingWithDetails) => m.isCreator)
      break
  }

  // Sort by date (upcoming first for non-past filters)
  if (activeFilter.value !== 'past') {
    result.sort((a: MeetingWithDetails, b: MeetingWithDetails) => {
      const dateA = new Date(a.time.from as string).getTime()
      const dateB = new Date(b.time.from as string).getTime()
      return dateA - dateB
    })
  } else {
    result.sort((a: MeetingWithDetails, b: MeetingWithDetails) => {
      const dateA = new Date(a.time.to as string).getTime()
      const dateB = new Date(b.time.to as string).getTime()
      return dateB - dateA
    })
  }

  return result
})

// Create meeting mutation using real API
const createMeetingMutation = useCreateMeetingMutation()

// Wrap the mutation to handle loading state and toast
const handleCreateMeetingMutation = (data: { 
  groupId: string
  location: string
  time: MeetingTime
  invited?: string[]
  notes?: string
}) => {
  creatingMeeting.value = true
  createMeetingMutation.mutate(data, {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] })
      closeCreateModal()
      showToast('Meeting created successfully!', 'success')
    },
    onError: (error: any) => {
      showToast(error?.response?.data?.message || 'Failed to create meeting', 'error')
    },
    onSettled: () => {
      creatingMeeting.value = false
    }
  })
}

// Respond to meeting mutation
const respondToMeetingMutation = useMutation({
  mutationFn: ({ meetingId, status }: { meetingId: string; status: 'accepted' | 'declined' }) => {
    return meetingMockAPI.respondToMeeting(meetingId, status)
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['meetings'] })
    // Update selected meeting
    if (selectedMeeting.value) {
      const updatedMeeting = meetingsData.value.find((m: MeetingWithDetails) => m._id === selectedMeeting.value?._id)
      if (updatedMeeting) {
        selectedMeeting.value = updatedMeeting
      }
    }
    showToast('Response submitted successfully!', 'success')
  },
  onError: () => {
    showToast('Failed to respond to meeting', 'error')
  },
  onSettled: () => {
    responding.value = false
  }
})

// Delete meeting mutation (single)
const deleteMeetingMutation = useMutation({
  mutationFn: (meetingId: string) => {
    return deleteMeeting(meetingId)
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['meetings'] })
    closeDeleteModal()
    showToast('Meeting deleted successfully', 'success')
  },
  onError: () => {
    showToast('Failed to delete meeting', 'error')
  }
})

// Delete multiple meetings mutation
const deleteMultipleMeetingsMutation = useMutation({
  mutationFn: (meetingIds: string[]) => {
    return deleteMultipleMeetings(meetingIds)
  },
  onSuccess: (data) => {
    queryClient.invalidateQueries({ queryKey: ['meetings'] })
    selectedIds.value.clear()
    isDeletingMultiple.value = false
    showToast(data.message, 'success')
  },
  onError: () => {
    isDeletingMultiple.value = false
    showToast('Failed to delete meetings', 'error')
  }
})

// Selection methods
const toggleSelect = (meetingId: string) => {
  if (selectedIds.value.has(meetingId)) {
    selectedIds.value.delete(meetingId)
  } else {
    selectedIds.value.add(meetingId)
  }
  // Trigger reactivity
  selectedIds.value = new Set(selectedIds.value)
}

const selectAllVisible = () => {
  filteredMeetings.value.forEach((m: MeetingWithDetails) => {
    selectedIds.value.add(m._id)
  })
  selectedIds.value = new Set(selectedIds.value)
}

const clearSelection = () => {
  selectedIds.value.clear()
  selectedIds.value = new Set()
}

const deleteSelected = () => {
  const ids = Array.from(selectedIds.value)
  isDeletingMultiple.value = true
  deleteMultipleMeetingsMutation.mutate(ids)
}

// Methods
const openCreateModal = () => {
  isCreateModalOpen.value = true
}

const closeCreateModal = () => {
  isCreateModalOpen.value = false
}

const handleCreateMeeting = (data: { 
  groupId: string
  location: string
  time: MeetingTime
  invited?: string[]
  notes?: string
}) => {
  handleCreateMeetingMutation(data)
}

const openMeetingDetail = (meeting: MeetingWithDetails) => {
  selectedMeeting.value = meeting
  isDetailModalOpen.value = true
}

const closeDetailModal = () => {
  isDetailModalOpen.value = false
  selectedMeeting.value = null
}

const handleRespondToMeeting = (meetingId: string, status: 'accepted' | 'declined') => {
  responding.value = true
  respondToMeetingMutation.mutate({ meetingId, status })
}

const handleEditMeeting = (_meeting: MeetingWithDetails) => {
  showToast('Edit meeting feature coming soon!', 'success')
  closeDetailModal()
}

const handleDeleteMeeting = (meeting: MeetingWithDetails) => {
  meetingToDelete.value = meeting
  isDeleteModalOpen.value = true
}

const closeDeleteModal = () => {
  isDeleteModalOpen.value = false
  meetingToDelete.value = null
}

const handleConfirmDelete = () => {
  if (meetingToDelete.value) {
    deleteMeetingMutation.mutate(meetingToDelete.value._id)
    closeDeleteModal()
  }
}

const clearFilters = () => {
  searchQuery.value = ''
  debouncedSearchQuery.value = ''
  activeFilter.value = 'all'
  currentPage.value = 1
}

const loadMore = () => {
  if (isLoadingMore.value || !hasMoreMeetings.value) return
  
  isLoadingMore.value = true
  currentPage.value++
  
  queryClient.invalidateQueries({ queryKey: ['meetings'] }).then(() => {
    isLoadingMore.value = false
  }).catch(() => {
    isLoadingMore.value = false
  })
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

