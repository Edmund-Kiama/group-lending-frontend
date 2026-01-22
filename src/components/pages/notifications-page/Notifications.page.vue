<template>
  <div class="min-h-screen bg-background">
    <!-- Main Container -->
    <div class="mx-auto">
      <!-- Page Header -->
      <NotificationHeader />

      <!-- Filter Tabs and Search -->
      <div class="px-6 pb-4">
        <NotificationFilters
          v-model:active-filter="activeFilter"
          v-model:search-query="searchQuery"
          :filter-tabs="filterTabs"
          :unread-count="unreadCount"
          @mark-all-as-read="markAllAsRead"
        />
      </div>

      <!-- Notifications List -->
      <div class="px-6 pb-8">
        <NotificationList
          :loading="loading"
          :notifications="filteredNotifications"
          :has-more="hasMoreNotifications"
          :search-query="searchQuery"
          :load-more-loading="loadMoreLoading"
          @item-click="handleNotificationClick"
          @toggle-read="toggleReadStatus"
          @delete="deleteNotification"
          @load-more="loadMore"
        />
      </div>

      <!-- Toast Notification -->
      <Transition name="toast">
        <div 
          v-if="toast.show" 
          class="fixed bottom-6 right-6 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 z-50"
          :class="toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
        >
          <i :class="toast.type === 'success' ? 'pi pi-check-circle' : 'pi pi-times-circle'"></i>
          <span>{{ toast.message }}</span>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted } from 'vue'
import type { Notification } from '../../../lib/typings/index.typings'
import { currentUser } from '../../../lib/mockData'

// Import components
import NotificationHeader from './_components/NotificationHeader.vue'
import NotificationFilters from './_components/NotificationFilters.vue'
import NotificationList from './_components/NotificationList.vue'

// Mock data based on backend notification model
const mockNotifications: Notification[] = [
  {
    _id: '1',
    userId: currentUser._id,
    type: 'GROUP_INVITE_CREATED',
    message: 'John Doe has invited you to join "Investment Club" group',
    metadata: { groupId: 'group1', inviteId: 'invite1' },
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString() // 5 minutes ago
  },
  {
    _id: '2',
    userId: currentUser._id,
    type: 'GROUP_MEETING_INVITATION',
    message: 'You are invited to "Weekly Planning Meeting" scheduled for tomorrow at 10:00 AM',
    metadata: { groupId: 'group2', meetingId: 'meeting1' },
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString() // 30 minutes ago
  },
  {
    _id: '3',
    userId: currentUser._id,
    type: 'GROUP_MEMBER_ADDED',
    message: 'Sarah Smith joined your group "Tech Enthusiasts"',
    metadata: { groupId: 'group3' },
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() // 2 hours ago
  },
  {
    _id: '4',
    userId: currentUser._id,
    type: 'ELECTION_CREATED',
    message: 'A new election for "President" position has been created in "Tech Enthusiasts"',
    metadata: { groupId: 'group3', electionId: 'election1', positionId: 'position1' },
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() // 5 hours ago
  },
  {
    _id: '5',
    userId: currentUser._id,
    type: 'CANDIDATE_NOMINATED',
    message: 'You have been nominated for "Secretary" position in "Investment Club"',
    metadata: { groupId: 'group1', electionId: 'election2', positionId: 'position2' },
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() // 1 day ago
  },
  {
    _id: '6',
    userId: currentUser._id,
    type: 'GROUP_MEETING_CREATED',
    message: 'New meeting "Q1 Review" has been scheduled for Friday at 2:00 PM',
    metadata: { groupId: 'group1', meetingId: 'meeting2' },
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString() // 2 days ago
  },
  {
    _id: '7',
    userId: currentUser._id,
    type: 'GROUP_INVITE_ACCEPTED',
    message: 'Mike Johnson accepted your invitation to join "Investment Club"',
    metadata: { groupId: 'group1', inviteId: 'invite2' },
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString() // 3 days ago
  },
  {
    _id: '8',
    userId: currentUser._id,
    type: 'POSITION_CREATED',
    message: 'New position "Treasurer" has been added for election in "Tech Enthusiasts"',
    metadata: { groupId: 'group3', positionId: 'position3' },
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString() // 4 days ago
  },
  {
    _id: '9',
    userId: currentUser._id,
    type: 'GROUP_CREATED',
    message: 'You successfully created the group "Book Club"',
    metadata: { groupId: 'group4' },
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString() // 5 days ago
  },
  {
    _id: '10',
    userId: currentUser._id,
    type: 'GROUP_INVITE_DECLINED',
    message: 'Emily Brown declined your invitation to join "Investment Club"',
    metadata: { groupId: 'group1', inviteId: 'invite3' },
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 144).toISOString() // 6 days ago
  }
]

// State
const loading = ref(false)
const loadMoreLoading = ref(false)
const notifications = ref<Notification[]>([...mockNotifications])
const searchQuery = ref('')
const activeFilter = ref('all')
const hasMoreNotifications = ref(false)

// Toast
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Filter tabs
const filterTabs = computed(() => [
  { id: 'all', label: 'All', icon: 'pi pi-list', count: notifications.value.length },
  { id: 'unread', label: 'Unread', icon: 'pi pi-envelope', count: unreadCount.value },
  { id: 'group', label: 'Groups', icon: 'pi pi-users', count: groupCount.value },
  { id: 'meeting', label: 'Meetings', icon: 'pi pi-calendar', count: meetingCount.value },
  { id: 'election', label: 'Elections', icon: 'pi pi-vote', count: electionCount.value },
  { id: 'system', label: 'System', icon: 'pi pi-cog', count: systemCount.value }
])

// Computed counts
const unreadCount = computed(() => notifications.value.filter(n => !n.isRead).length)
const groupCount = computed(() => notifications.value.filter(n => n.type.startsWith('GROUP')).length)
const meetingCount = computed(() => notifications.value.filter(n => n.type.startsWith('GROUP_MEETING')).length)
const electionCount = computed(() => notifications.value.filter(n => 
  n.type.startsWith('POSITION') || n.type.startsWith('ELECTION') || n.type === 'CANDIDATE_NOMINATED'
).length)
const systemCount = computed(() => notifications.value.filter(n => 
  n.type === 'USER_CREATION' || n.type === 'ADMIN_CREATION'
).length)

// Filtered notifications
const filteredNotifications = computed(() => {
  let result = [...notifications.value]

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(n => 
      n.message.toLowerCase().indexOf(query) !== -1 ||
      n.type.toLowerCase().indexOf(query) !== -1
    )
  }

  // Apply category filter
  switch (activeFilter.value) {
    case 'unread':
      result = result.filter(n => !n.isRead)
      break
    case 'group':
      result = result.filter(n => n.type.startsWith('GROUP'))
      break
    case 'meeting':
      result = result.filter(n => n.type.startsWith('GROUP_MEETING'))
      break
    case 'election':
      result = result.filter(n => 
        n.type.startsWith('POSITION') || n.type.startsWith('ELECTION') || n.type === 'CANDIDATE_NOMINATED'
      )
      break
    case 'system':
      result = result.filter(n => n.type === 'USER_CREATION' || n.type === 'ADMIN_CREATION')
      break
  }

  // Sort by date (newest first)
  result.sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime()
    const dateB = new Date(b.createdAt || 0).getTime()
    return dateB - dateA
  })

  return result
})

// Actions
const handleNotificationClick = (notification: Notification) => {
  if (!notification.isRead) {
    toggleReadStatus(notification)
  }
}

const toggleReadStatus = (notification: Notification) => {
  notification.isRead = !notification.isRead
  showToast(
    notification.isRead ? 'Notification marked as read' : 'Notification marked as unread',
    'success'
  )
}

const markAllAsRead = () => {
  notifications.value.forEach(n => n.isRead = true)
  showToast('All notifications marked as read', 'success')
}

const deleteNotification = (id: string) => {
  const index = notifications.value.findIndex(n => n._id === id)
  if (index > -1) {
    notifications.value.splice(index, 1)
    showToast('Notification deleted', 'success')
  }
}

const loadMore = () => {
  // Simulate loading more notifications
  loadMoreLoading.value = true
  setTimeout(() => {
    loadMoreLoading.value = false
    hasMoreNotifications.value = false
    showToast('No more notifications to load', 'success')
  }, 1000)
}

// Show toast notification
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
  // Simulate initial loading
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
})
</script>

<style scoped>
/* Smooth animations */
* {
  transition-property: background-color, border-color, color;
  transition-duration: 150ms;
  transition-timing-function: ease-in-out;
}

/* Toast transition */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* Notification hover effect */
:deep(.group:hover) {
  transform: translateY(-2px);
}

/* Scrollbar styling */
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

