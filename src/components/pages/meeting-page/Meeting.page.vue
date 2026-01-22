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
              <p class="text-xl font-bold text-primary">{{ upcomingCount }}</p>
            </div>
            <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
              <p class="text-sm text-secondary">Pending</p>
              <p class="text-xl font-bold text-yellow-500">{{ pendingCount }}</p>
            </div>
            <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
              <p class="text-sm text-secondary">Past</p>
              <p class="text-xl font-bold text-secondary">{{ pastCount }}</p>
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
          :show-create-button="true"
          :show-view-toggle="true"
          search-placeholder="Search by location or group..."
          @create-meeting="openCreateModal"
          @clear-filters="clearFilters"
        />
      </div>

      <!-- Meetings Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center py-16">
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
              :show-action-button="true"
              action-label="View Details"
              action-icon="pi pi-eye"
              @click="openMeetingDetail"
              @action="openMeetingDetail"
            />
          </div>

          <!-- List View -->
          <div v-else class="space-y-3">
            <MeetingCard
              v-for="meeting in filteredMeetings"
              :key="meeting._id"
              :meeting="meeting"
              :show-action-button="true"
              action-label="View Details"
              action-icon="pi pi-eye"
              @click="openMeetingDetail"
              @action="openMeetingDetail"
            />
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
      :available-users="availableUsers"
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
import type { MeetingWithDetails, Group, User, MeetingTime } from '../../../lib/typings/index.typings'
import { meetingMockAPI, mockGroups, mockUsers, currentUser } from '../../../lib/mockData'
import MeetingFilters from './_components/MeetingFilters.vue'
import MeetingCard from './_components/MeetingCard.vue'
import MeetingList from './_components/MeetingList.vue'
import CreateMeetingModal from './_components/CreateMeetingModal.vue'
import MeetingDetailModal from './_components/MeetingDetailModal.vue'

// State
const loading = ref(true)
const meetings = ref<MeetingWithDetails[]>([])
const searchQuery = ref('')
const activeFilter = ref('all')
const view = ref<'list' | 'grid'>('grid')

// Modal states
const isCreateModalOpen = ref(false)
const isDetailModalOpen = ref(false)
const selectedMeeting = ref<MeetingWithDetails | null>(null)
const creatingMeeting = ref(false)
const responding = reactive({ value: false })

// Toast state
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Mock data for groups and users
const availableGroups = ref<Group[]>(mockGroups as unknown as Group[])
const availableUsers = ref<User[]>(mockUsers)

// Filter tabs
const filterTabs = computed(() => [
  { id: 'all', label: 'All', icon: 'pi pi-list', count: meetings.value.length },
  { id: 'upcoming', label: 'Upcoming', icon: 'pi pi-calendar', count: upcomingCount.value },
  { id: 'past', label: 'Past', icon: 'pi pi-history', count: pastCount.value },
  { id: 'my-invitations', label: 'My Invitations', icon: 'pi pi-envelope', count: myInvitationsCount.value },
  { id: 'created-by-me', label: 'Created by Me', icon: 'pi pi-star', count: createdByMeCount.value }
])

// Computed counts
const upcomingCount = computed(() => {
  const now = new Date()
  return meetings.value.filter(m => new Date(m.time.from as string) > now).length
})

const pastCount = computed(() => {
  const now = new Date()
  return meetings.value.filter(m => new Date(m.time.to as string) < now).length
})

const pendingCount = computed(() => {
  return meetings.value.filter(m => m.userResponse === 'pending').length
})

const myInvitationsCount = computed(() => {
  return meetings.value.filter(m => 
    m.userResponse && ['pending', 'accepted', 'declined'].includes(m.userResponse) && !m.isCreator
  ).length
})

const createdByMeCount = computed(() => {
  return meetings.value.filter(m => m.isCreator).length
})

// Filtered meetings
const filteredMeetings = computed(() => {
  let result = [...meetings.value]

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(m => 
      m.location.toLowerCase().includes(query) ||
      (m.groupDetails as any)?.name?.toLowerCase().includes(query)
    )
  }

  // Apply category filter
  const now = new Date()
  switch (activeFilter.value) {
    case 'upcoming':
      result = result.filter(m => new Date(m.time.from as string) > now)
      break
    case 'past':
      result = result.filter(m => new Date(m.time.to as string) < now)
      break
    case 'my-invitations':
      result = result.filter(m => 
        m.userResponse && ['pending', 'accepted', 'declined'].includes(m.userResponse) && !m.isCreator
      )
      break
    case 'created-by-me':
      result = result.filter(m => m.isCreator)
      break
  }

  // Sort by date (upcoming first for non-past filters)
  if (activeFilter.value !== 'past') {
    result.sort((a, b) => {
      const dateA = new Date(a.time.from as string).getTime()
      const dateB = new Date(b.time.from as string).getTime()
      return dateA - dateB
    })
  } else {
    result.sort((a, b) => {
      const dateA = new Date(a.time.to as string).getTime()
      const dateB = new Date(b.time.to as string).getTime()
      return dateB - dateA
    })
  }

  return result
})

// Methods
const loadMeetings = async () => {
  loading.value = true
  try {
    meetings.value = await meetingMockAPI.getMeetings()
  } catch (error) {
    showToast('Failed to load meetings', 'error')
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

const handleCreateMeeting = async (data: { 
  groupId: string
  location: string
  time: MeetingTime
  invited?: string[]
  notes?: string
}) => {
  creatingMeeting.value = true
  try {
    await meetingMockAPI.createMeeting({
      groupId: data.groupId,
      location: data.location,
      time: data.time,
      invited: data.invited
    })
    await loadMeetings()
    closeCreateModal()
    showToast('Meeting created successfully!', 'success')
  } catch (error) {
    showToast('Failed to create meeting', 'error')
  } finally {
    creatingMeeting.value = false
  }
}

const openMeetingDetail = (meeting: MeetingWithDetails) => {
  selectedMeeting.value = meeting
  isDetailModalOpen.value = true
}

const closeDetailModal = () => {
  isDetailModalOpen.value = false
  selectedMeeting.value = null
}

const handleRespondToMeeting = async (meetingId: string, status: 'accepted' | 'declined') => {
  responding.value = true
  try {
    await meetingMockAPI.respondToMeeting(meetingId, status)
    await loadMeetings()
    // Update selected meeting
    if (selectedMeeting.value?._id === meetingId) {
      selectedMeeting.value = meetings.value.find(m => m._id === meetingId) || null
    }
    showToast(`You ${status === 'accepted' ? 'accepted' : 'declined'} the meeting`, 'success')
  } catch (error) {
    showToast('Failed to respond to meeting', 'error')
  } finally {
    responding.value = false
  }
}

const handleEditMeeting = (meeting: MeetingWithDetails) => {
  showToast('Edit meeting feature coming soon!', 'success')
  closeDetailModal()
}

const handleDeleteMeeting = async (meeting: MeetingWithDetails) => {
  if (!confirm(`Are you sure you want to delete this meeting at "${meeting.location}"?`)) {
    return
  }
  
  try {
    await meetingMockAPI.deleteMeeting(meeting._id)
    await loadMeetings()
    closeDetailModal()
    showToast('Meeting deleted successfully', 'success')
  } catch (error) {
    showToast('Failed to delete meeting', 'error')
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
  loadMeetings()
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

