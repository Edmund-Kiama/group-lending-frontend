<template>
  <div class="h-screen bg-background flex flex-col overflow-hidden">
    <!-- Main Container -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Page Header -->
      <InviteHeader
        :pending-count="pendingCount"
        :incoming-count="incomingCount"
        :outgoing-count="outgoingCount"
        :loading="loading"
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
        />
      </div>

      <!-- Invites Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center py-16">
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
import { ref, computed, reactive, onMounted } from 'vue'
import type { InviteWithDetails, Group, User } from '../../../lib/typings/index.typings'
import { inviteMockAPI, mockGroups, mockUsers, currentUser } from '../../../lib/mockData'
import InviteFilters from './_components/InviteFilters.vue'
import InviteCard from './_components/InviteCard.vue'
import CreateInviteModal from './_components/CreateInviteModal.vue'
import InviteDetailModal from './_components/InviteDetailModal.vue'
import InviteHeader from './_components/InviteHeader.vue'

// State
const loading = ref(true)
const invites = ref<InviteWithDetails[]>([])
const searchQuery = ref('')
const activeFilter = ref('all')
const view = ref<'list' | 'grid'>('grid')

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

// Mock data for groups and users
const availableGroups = ref<Group[]>(mockGroups as unknown as Group[])
const availableUsers = ref<User[]>(mockUsers.filter(u => u._id !== currentUser._id))

// Filter tabs
const filterTabs = computed(() => [
  { id: 'all', label: 'All', icon: 'pi pi-list', count: invites.value.length },
  { id: 'incoming', label: 'Incoming', icon: 'pi pi-sign-in', count: incomingCount.value },
  { id: 'outgoing', label: 'Outgoing', icon: 'pi pi-sign-out', count: outgoingCount.value },
  { id: 'pending', label: 'Pending', icon: 'pi pi-clock', count: pendingInvitesCount.value },
  { id: 'accepted', label: 'Accepted', icon: 'pi pi-check', count: acceptedCount.value },
  { id: 'declined', label: 'Declined', icon: 'pi pi-times', count: declinedCount.value }
])

// Computed counts
const pendingCount = computed(() => {
  return invites.value.filter(inv => 
    (inv.status === 'pending') && 
    ((inv.isIncoming && !inv.isOutgoing) || (!inv.isIncoming && inv.isOutgoing))
  ).length
})

const incomingCount = computed(() => {
  return invites.value.filter(inv => inv.isIncoming && !inv.isOutgoing).length
})

const outgoingCount = computed(() => {
  return invites.value.filter(inv => inv.isOutgoing && !inv.isIncoming).length
})

const pendingInvitesCount = computed(() => {
  return invites.value.filter(inv => inv.status === 'pending').length
})

const acceptedCount = computed(() => {
  return invites.value.filter(inv => inv.status === 'accepted').length
})

const declinedCount = computed(() => {
  return invites.value.filter(inv => inv.status === 'declined').length
})

// Filtered invites
const filteredInvites = computed(() => {
  let result = [...invites.value]

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(inv => {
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

  // Apply category filter
  switch (activeFilter.value) {
    case 'incoming':
      result = result.filter(inv => inv.isIncoming && !inv.isOutgoing)
      break
    case 'outgoing':
      result = result.filter(inv => inv.isOutgoing && !inv.isIncoming)
      break
    case 'pending':
      result = result.filter(inv => inv.status === 'pending')
      break
    case 'accepted':
      result = result.filter(inv => inv.status === 'accepted')
      break
    case 'declined':
      result = result.filter(inv => inv.status === 'declined')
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
const loadInvites = async () => {
  loading.value = true
  try {
    invites.value = await inviteMockAPI.getInvites()
  } catch (error) {
    showToast('Failed to load invites', 'error')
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

const handleCreateInvite = async (data: { 
  groupId: string
  receiverId: string
}) => {
  creatingInvite.value = true
  try {
    await inviteMockAPI.createInvite({
      groupId: data.groupId,
      receiverId: data.receiverId
    })
    await loadInvites()
    closeCreateModal()
    showToast('Invite created successfully!', 'success')
  } catch (error) {
    showToast('Failed to create invite', 'error')
  } finally {
    creatingInvite.value = false
  }
}

const openInviteDetail = (invite: InviteWithDetails) => {
  selectedInvite.value = invite
  isDetailModalOpen.value = true
}

const closeDetailModal = () => {
  isDetailModalOpen.value = false
  selectedInvite.value = null
}

const handleRespondToInvite = async (status: 'accepted' | 'declined') => {
  if (!selectedInvite.value) return
  const inviteId = selectedInvite.value._id
  responding.value = true
  try {
    await inviteMockAPI.respondToInvite(inviteId, status)
    await loadInvites()
    // Update selected invite
    if (selectedInvite.value?._id === inviteId) {
      selectedInvite.value = invites.value.find(inv => inv._id === inviteId) || null
    }
    showToast(`You ${status === 'accepted' ? 'accepted' : 'declined'} the invite`, 'success')
  } catch (error) {
    showToast('Failed to respond to invite', 'error')
  } finally {
    responding.value = false
  }
}

const handleCancelInvite = async (invite: InviteWithDetails) => {
  if (!confirm(`Are you sure you want to cancel this invite to "${(invite.receiverDetails as any)?.name}"?`)) {
    return
  }
  
  try {
    await inviteMockAPI.cancelInvite(invite._id)
    await loadInvites()
    closeDetailModal()
    showToast('Invite cancelled successfully', 'success')
  } catch (error) {
    showToast('Failed to cancel invite', 'error')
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
  loadInvites()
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

