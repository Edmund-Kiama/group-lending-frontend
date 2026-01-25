<template>
  <div class="h-screen bg-background flex flex-col overflow-hidden">
    <!-- Main Container -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Page Header -->
      <InviteHeader
        :pending-count="pendingCount"
        :incoming-count="incomingCount"
        :outgoing-count="outgoingCount"
        :loading="isLoading"
        @create-invite="openCreateModal"
      />

      <!-- Filters Section -->
      <div class="px-6 py-4 border-b border-secondary/10 bg-surface/50 shrink-0">
        <InviteFilters
          :tabs="filterTabs"
          v-model:active-filter="activeFilter"
          v-model:search-query="searchQuery"
          v-model:view="view"
          :show-create-button="true"
          :show-view-toggle="true"
          search-placeholder="Search by group, sender, or receiver..."
          @create-invite="openCreateModal"
          @clear-filters="clearFilters"
          :loading="isLoading" />
      </div>

      <!-- Invites Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- Loading State -->
        <div v-if="isLoading" class="flex justify-center py-16">
          <div class="flex flex-col items-center gap-4">
            <i class="pi pi-spin pi-spinner text-4xl text-accent"></i>
            <p class="text-secondary">Loading invites...</p>
          </div>
        </div>

        <!-- Invites Grid/List -->
        <div v-else-if="filteredInvites.length > 0">
          <!-- Grid View -->
          <div v-if="view === 'grid'" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <InviteCard
              v-for="invite in filteredInvites"
              :key="invite._id"
              :invite="invite"
              :show-action-button="true"
              action-label="View Details"
              action-icon="pi pi-eye"
              @click="openInviteDetail"
              @action="openInviteDetail"
            />
          </div>

          <!-- List View -->
          <div v-else class="space-y-3">
            <InviteCard
              v-for="invite in filteredInvites"
              :key="invite._id"
              :invite="invite"
              :show-action-button="true"
              action-label="View Details"
              action-icon="pi pi-eye"
              @click="openInviteDetail"
              @action="openInviteDetail"
           
            />
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="bg-surface rounded-xl p-12 shadow-sm border border-secondary/20 text-center max-w-lg mx-auto mt-8">
          <div class="w-20 h-20 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
            <i class="pi pi-envelope text-4xl text-secondary"></i>
          </div>
          <h3 class="text-xl font-semibold text-primary mb-2">No invites found</h3>
          <p class="text-secondary mb-6">
            {{ searchQuery || activeFilter !== 'all' 
              ? 'Try adjusting your filters or search query.'
              : 'Create your first invite to get started!'
            }}
          </p>
          <button
            v-if="!searchQuery && activeFilter === 'all'"
            @click="openCreateModal"
            class="px-6 py-3 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 flex items-center gap-2 mx-auto"
          >
            <i class="pi pi-plus-circle"></i>
            Create Invite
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

    <!-- Create Invite Modal -->
    <CreateInviteModal
      :is-open="isCreateModalOpen"
      :groups="availableGroups"
      :available-users="availableUsers"
      :loading="creatingInvite"
      @close="closeCreateModal"
      @submit="handleCreateInvite"
    />

    <!-- Invite Detail Modal -->
    <InviteDetailModal
      :is-open="isDetailModalOpen"
      :invite="selectedInvite"
      :loading="responding.value"
      @close="closeDetailModal"
      @respond="handleRespondToInvite"
      @cancel="handleCancelInvite"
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
import type { InviteWithDetails, Group, User } from '../../../lib/typings/index.typings'
import { useUserInvites } from '../../../lib/apis/group-invite/get-user-invites.api'
import { useUserGroups } from '../../../lib/apis/group/list-user-groups.api'
import { respondToInvite } from '../../../lib/apis/group-invite/invite-response.api'
import { cancelInviteApi } from '../../../lib/apis/group-invite/cancel-invite.api'
import { createInviteApi } from '../../../lib/apis/group-invite/create-invite.api'
import { debounce } from '../../../helper'
import { useAuthStore } from '../../../stores/auth.store'
import InviteFilters from './_components/InviteFilters.vue'
import InviteCard from './_components/InviteCard.vue'
import CreateInviteModal from './_components/CreateInviteModal.vue'
import InviteDetailModal from './_components/InviteDetailModal.vue'
import InviteHeader from './_components/InviteHeader.vue'

// Query Client
const queryClient = useQueryClient()

// Auth store
const authStore = useAuthStore()
const currentUser = authStore.getUser()
const currentUserId = computed(() => currentUser._id)

// State
const searchQuery = ref('')
const debouncedSearchQuery = ref('')
const activeFilter = ref('all')
const view = ref<'list' | 'grid'>('grid')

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
const selectedInvite = ref<InviteWithDetails | null>(null)
const creatingInvite = ref(false)
const responding = reactive({ value: false })

// Toast state
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Get current filter params
function getCurrentFilters() {
  const filters: { type?: string; status?: string; search?: string } = {}

  if (debouncedSearchQuery.value) {
    filters.search = debouncedSearchQuery.value
  }

  // Map active filter to type and status
  switch (activeFilter.value) {
    case 'incoming':
      filters.type = 'incoming'
      break
    case 'outgoing':
      filters.type = 'outgoing'
      break
    case 'pending':
      filters.status = 'pending'
      break
    case 'accepted':
      filters.status = 'accepted'
      break
    case 'declined':
      filters.status = 'declined'
      break
  }

  return filters
}

// Fetch invites with reactive filters
const { 
  data: responseData, 
  isLoading,
  refetch 
} = useUserInvites(
  currentUserId.value,
  () => getCurrentFilters()
)

// Invites list from API
const invitesData = computed(() => {
  const data = responseData.value as any
  return data?.data || []
})

// Counts from API response
const countsData = computed(() => {
  const data = responseData.value as any
  return data?.counts || {
    total: 0,
    all: 0,
    incoming: 0,
    outgoing: 0,
    pending: 0,
    accepted: 0,
    declined: 0
  }
})

// Filter tabs
const filterTabs = computed(() => {
  const c = countsData.value as any
  return [
    { id: 'all', label: 'All', icon: 'pi pi-list', count: c.all || c.total || 0 },
    { id: 'incoming', label: 'Incoming', icon: 'pi pi-sign-in', count: c.incoming || 0 },
    { id: 'outgoing', label: 'Outgoing', icon: 'pi pi-sign-out', count: c.outgoing || 0 },
    { id: 'pending', label: 'Pending', icon: 'pi pi-clock', count: c.pending || 0 },
    { id: 'accepted', label: 'Accepted', icon: 'pi pi-check', count: c.accepted || 0 },
    { id: 'declined', label: 'Declined', icon: 'pi pi-times', count: c.declined || 0 }
  ]
})

// Computed counts for header
const pendingCount = computed(() => {
  return countsData.value?.pending || 0
})

const incomingCount = computed(() => {
  return countsData.value?.incoming || 0
})

const outgoingCount = computed(() => {
  return countsData.value?.outgoing || 0
})

// Filtered invites
const filteredInvites = computed(() => {
  let result = [...invitesData.value]

  // Apply search filter
  if (debouncedSearchQuery.value) {
    const query = debouncedSearchQuery.value.toLowerCase()
    result = result.filter((inv: InviteWithDetails) => {
      const groupName = (inv.groupDetails as any)?.name?.toLowerCase() || ''
      const senderName = (inv.senderDetails as any)?.name?.toLowerCase() || ''
      const receiverName = (inv.receiverDetails as any)?.name?.toLowerCase() || ''
      const status = inv.status?.toLowerCase() || ''
      
      return (
        groupName.includes(query) ||
        senderName.includes(query) ||
        receiverName.includes(query) ||
        status.includes(query)
      )
    })
  }

  // Apply category filter (additional client-side filtering)
  switch (activeFilter.value) {
    case 'incoming':
      result = result.filter((inv: InviteWithDetails) => inv.isIncoming && !inv.isOutgoing)
      break
    case 'outgoing':
      result = result.filter((inv: InviteWithDetails) => inv.isOutgoing && !inv.isIncoming)
      break
    case 'pending':
      result = result.filter((inv: InviteWithDetails) => inv.status === 'pending')
      break
    case 'accepted':
      result = result.filter((inv: InviteWithDetails) => inv.status === 'accepted')
      break
    case 'declined':
      result = result.filter((inv: InviteWithDetails) => inv.status === 'declined')
      break
  }

  return result
})

// Fetch user's groups for create modal
const { data: groupsData } = useUserGroups(currentUserId.value)

// Transform groups for the modal
const availableGroups = computed(() => {
  if (!groupsData.value) return []
  return groupsData.value.map((membership: any) => membership.group)
})

// Available users for create modal (other group members)
const availableUsers = ref<User[]>([])

// Update available users when groups change
watch(groupsData, () => {
  // For now, we'll leave this empty as the CreateInviteModal
  // should fetch users based on selected group
  availableUsers.value = []
})

// Create invite mutation
const createInviteMutation = useMutation({
  mutationFn: ({ groupId, receiverId }: { groupId: string; receiverId: string }) => {
    return createInviteApi({ groupId, receiverId })
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['invites'] })
    closeCreateModal()
    showToast('Invite created successfully!', 'success')
  },
  onError: (error: any) => {
    showToast(error?.response?.data?.message || 'Failed to create invite', 'error')
  },
  onSettled: () => {
    creatingInvite.value = false
  }
})

// Respond to invite mutation
const respondMutation = useMutation({
  mutationFn: ({ inviteId, status }: { inviteId: string; status: 'accepted' | 'declined' }) => {
    return respondToInvite(inviteId, status)
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['invites'] })
    if (selectedInvite.value) {
      const updatedInvite = invitesData.value.find((inv: InviteWithDetails) => inv._id === selectedInvite.value?._id)
      if (updatedInvite) {
        selectedInvite.value = updatedInvite
      }
    }
    showToast('Response submitted successfully!', 'success')
  },
  onError: () => {
    showToast('Failed to respond to invite', 'error')
  },
  onSettled: () => {
    responding.value = false
  }
})

// Cancel invite mutation
const cancelInviteMutation = useMutation({
  mutationFn: (inviteId: string) => {
    return cancelInviteApi(inviteId)
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['invites'] })
    closeDetailModal()
    showToast('Invite cancelled successfully', 'success')
  },
  onError: () => {
    showToast('Failed to cancel invite', 'error')
  }
})

// Methods
const openCreateModal = () => {
  isCreateModalOpen.value = true
}

const closeCreateModal = () => {
  isCreateModalOpen.value = false
}

const handleCreateInvite = (data: { 
  groupId: string
  receiverId: string
}) => {
  creatingInvite.value = true
  createInviteMutation.mutate(data)
}

const openInviteDetail = (invite: InviteWithDetails) => {
  selectedInvite.value = invite
  isDetailModalOpen.value = true
}

const closeDetailModal = () => {
  isDetailModalOpen.value = false
  selectedInvite.value = null
}

const handleRespondToInvite = (status: 'accepted' | 'declined') => {
  if (!selectedInvite.value) return
  const inviteId = selectedInvite.value._id
  responding.value = true
  respondMutation.mutate({ inviteId, status })
}

const handleCancelInvite = (invite: InviteWithDetails) => {
  cancelInviteMutation.mutate(invite._id)
}

const clearFilters = () => {
  searchQuery.value = ''
  debouncedSearchQuery.value = ''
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

// Watch for filter changes to refetch
watch([activeFilter, debouncedSearchQuery], () => {
  refetch()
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

