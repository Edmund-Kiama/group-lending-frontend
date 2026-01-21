<template>
  <div class="min-h-screen bg-background">
    <!-- Main Container -->
    <div class="max-w-4xl mx-auto">
      <!-- Page Header -->
      <div class="px-6 py-8">
        <h1 class="text-3xl font-bold text-primary">Notifications</h1>
        <p class="text-secondary mt-1">Stay updated with your group activities</p>
      </div>

      <!-- Filter Tabs -->
      <div class="px-6 pb-4">
        <div class="flex flex-wrap gap-2 bg-surface rounded-xl p-2 shadow-sm border border-secondary/20">
          <button
            v-for="tab in filterTabs"
            :key="tab.id"
            @click="activeFilter = tab.id"
            class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            :class="activeFilter === tab.id 
              ? 'bg-accent text-primary' 
              : 'text-secondary hover:bg-background hover:text-primary'"
          >
            <i :class="[tab.icon, 'mr-2']"></i>
            {{ tab.label }}
            <span 
              v-if="tab.count > 0"
              class="ml-2 px-2 py-0.5 rounded-full text-xs"
              :class="activeFilter === tab.id ? 'bg-primary text-accent' : 'bg-secondary/20 text-secondary'"
            >
              {{ tab.count }}
            </span>
          </button>
        </div>
      </div>

      <!-- Search and Actions -->
      <div class="px-6 pb-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div class="relative flex-1 max-w-md">
          <i class="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-secondary"></i>
          <input 
            v-model="searchQuery"
            type="text"
            placeholder="Search notifications..."
            class="w-full pl-12 pr-4 py-3 bg-surface border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
          />
        </div>
        <div class="flex gap-2">
          <button 
            v-if="unreadCount > 0"
            @click="markAllAsRead"
            class="px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium hover:bg-accent/20 transition-colors flex items-center gap-2"
          >
            <i class="pi pi-check-square"></i>
            Mark all as read
          </button>
        </div>
      </div>

      <!-- Notifications List -->
      <div class="px-6 pb-8">
        <div class="space-y-3">
          <!-- Loading State -->
          <div v-if="loading" class="flex justify-center py-12">
            <i class="pi pi-spin pi-spinner text-3xl text-accent"></i>
          </div>

          <!-- Empty State -->
          <div v-else-if="filteredNotifications.length === 0" class="bg-surface rounded-xl p-12 shadow-sm border border-secondary/20 text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
              <i class="pi pi-bell text-3xl text-secondary"></i>
            </div>
            <h3 class="text-lg font-medium text-primary mb-2">No notifications</h3>
            <p class="text-secondary">{{ searchQuery ? 'Try adjusting your search' : 'You\'re all caught up!' }}</p>
          </div>

          <!-- Notification Items -->
          <div 
            v-else
            v-for="notification in filteredNotifications"
            :key="notification._id"
            @click="handleNotificationClick(notification)"
            class="group bg-surface rounded-xl p-4 shadow-sm border transition-all duration-200 cursor-pointer"
            :class="notification.isRead 
              ? 'border-secondary/20 opacity-75 hover:opacity-100' 
              : 'border-accent/30 bg-accent/5 hover:border-accent/50'"
          >
            <div class="flex items-start gap-4">
              <!-- Icon -->
              <div 
                class="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                :class="getNotificationIconBg(notification.type)"
              >
                <i :class="[getNotificationIcon(notification.type), 'text-lg']"></i>
              </div>

              <!-- Content -->
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <p 
                      class="font-medium text-primary"
                      :class="{ 'font-bold': !notification.isRead }"
                    >
                      {{ getNotificationTitle(notification.type) }}
                    </p>
                    <p class="text-secondary mt-1 line-clamp-2">{{ notification.message }}</p>
                  </div>
                  <!-- Unread indicator -->
                  <div 
                    v-if="!notification.isRead"
                    class="w-3 h-3 rounded-full bg-accent flex-shrink-0 mt-1"
                  ></div>
                </div>

                <!-- Footer -->
                <div class="flex items-center gap-4 mt-3">
                  <span class="text-sm text-secondary">
                    <i class="pi pi-clock mr-1"></i>
                    {{ formatTime(notification.createdAt) }}
                  </span>
                  <span 
                    class="text-xs px-2 py-1 rounded-full"
                    :class="getNotificationBadgeClass(notification.type)"
                  >
                    {{ getNotificationCategory(notification.type) }}
                  </span>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex flex-col gap-2">
                <button 
                  @click.stop="toggleReadStatus(notification)"
                  class="p-2 rounded-lg text-secondary hover:bg-background hover:text-accent transition-colors"
                  :title="notification.isRead ? 'Mark as unread' : 'Mark as read'"
                >
                  <i :class="notification.isRead ? 'pi pi-circle' : 'pi pi-check-circle'"></i>
                </button>
                <button 
                  @click.stop="deleteNotification(notification._id)"
                  class="p-2 rounded-lg text-secondary hover:bg-background hover:text-destructive transition-colors"
                  title="Delete"
                >
                  <i class="pi pi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Load More -->
        <div v-if="hasMoreNotifications && !loading" class="mt-6 text-center">
          <button 
            @click="loadMore"
            class="px-6 py-3 bg-surface border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors"
          >
            Load More
          </button>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <div 
      v-if="toast.show" 
      class="fixed bottom-6 right-6 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300"
      :class="toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
    >
      <i :class="toast.type === 'success' ? 'pi pi-check-circle' : 'pi pi-times-circle'"></i>
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted } from 'vue'
import type { Notification } from '../../../lib/typings/index.typings'
import { currentUser } from '../../../lib/mockData'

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

// Helper function to check if notification type contains a string
const typeContains = (type: string, search: string): boolean => {
  return type.indexOf(search) !== -1
}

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

// Notification icon mapping
const getNotificationIcon = (type: string): string => {
  const iconMap: Record<string, string> = {
    GROUP_CREATED: 'pi pi-users',
    GROUP_MEMBER_ADDED: 'pi pi-user-plus',
    GROUP_INVITE_CREATED: 'pi pi-send',
    GROUP_INVITE_DECLINED: 'pi pi-times',
    GROUP_INVITE_ACCEPTED: 'pi pi-check',
    GROUP_MEETING_CREATED: 'pi pi-calendar-plus',
    GROUP_MEETING_INVITATION: 'pi pi-calendar',
    GROUP_MEETING_ACCEPTED: 'pi pi-check-circle',
    GROUP_MEETING_DECLINED: 'pi pi-times-circle',
    POSITION_CREATED: 'pi pi-bookmark',
    POSITION_DELETED: 'pi pi-bookmark-fill',
    ELECTION_CREATED: 'pi pi-vote',
    ELECTION_DELETED: 'pi pi-vote',
    CANDIDATE_NOMINATED: 'pi pi-star',
    USER_CREATION: 'pi pi-user',
    ADMIN_CREATION: 'pi pi-shield'
  }
  return iconMap[type] || 'pi pi-bell'
}

const getNotificationIconBg = (type: string): string => {
  const bgMap: Record<string, string> = {
    GROUP_CREATED: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    GROUP_MEMBER_ADDED: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    GROUP_INVITE_CREATED: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    GROUP_INVITE_DECLINED: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    GROUP_INVITE_ACCEPTED: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    GROUP_MEETING_CREATED: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
    GROUP_MEETING_INVITATION: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
    GROUP_MEETING_ACCEPTED: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    GROUP_MEETING_DECLINED: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    POSITION_CREATED: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400',
    POSITION_DELETED: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    ELECTION_CREATED: 'bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400',
    ELECTION_DELETED: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    CANDIDATE_NOMINATED: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
    USER_CREATION: 'bg-gray-100 text-gray-600 dark:bg-gray-900/30 dark:text-gray-400',
    ADMIN_CREATION: 'bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400'
  }
  return bgMap[type] || 'bg-secondary/10 text-secondary'
}

const getNotificationTitle = (type: string): string => {
  const titleMap: Record<string, string> = {
    GROUP_CREATED: 'New Group Created',
    GROUP_MEMBER_ADDED: 'Member Added',
    GROUP_INVITE_CREATED: 'Group Invite',
    GROUP_INVITE_DECLINED: 'Invite Declined',
    GROUP_INVITE_ACCEPTED: 'Invite Accepted',
    GROUP_MEETING_CREATED: 'Meeting Scheduled',
    GROUP_MEETING_INVITATION: 'Meeting Invitation',
    GROUP_MEETING_ACCEPTED: 'Meeting Accepted',
    GROUP_MEETING_DECLINED: 'Meeting Declined',
    POSITION_CREATED: 'Position Created',
    POSITION_DELETED: 'Position Deleted',
    ELECTION_CREATED: 'New Election',
    ELECTION_DELETED: 'Election Deleted',
    CANDIDATE_NOMINATED: 'Candidate Nominated',
    USER_CREATION: 'Welcome!',
    ADMIN_CREATION: 'New Admin'
  }
  return titleMap[type] || 'Notification'
}

const getNotificationCategory = (type: string): string => {
  if (type.indexOf('GROUP') !== -1) return 'Group'
  if (type.indexOf('MEETING') !== -1) return 'Meeting'
  if (type.indexOf('POSITION') !== -1 || type.indexOf('ELECTION') !== -1 || type === 'CANDIDATE_NOMINATED') return 'Election'
  if (type === 'USER_CREATION' || type === 'ADMIN_CREATION') return 'System'
  return 'General'
}

const getNotificationBadgeClass = (type: string): string => {
  const classMap: Record<string, string> = {
    GROUP_CREATED: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    GROUP_MEMBER_ADDED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    GROUP_INVITE_CREATED: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    GROUP_INVITE_DECLINED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    GROUP_INVITE_ACCEPTED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    GROUP_MEETING_CREATED: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    GROUP_MEETING_INVITATION: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    GROUP_MEETING_ACCEPTED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    GROUP_MEETING_DECLINED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    POSITION_CREATED: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    POSITION_DELETED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    ELECTION_CREATED: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
    ELECTION_DELETED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    CANDIDATE_NOMINATED: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    USER_CREATION: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
    ADMIN_CREATION: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400'
  }
  return classMap[type] || 'bg-secondary/20 text-secondary'
}

// Format time
const formatTime = (dateString?: string): string => {
  if (!dateString) return 'Unknown'
  
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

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
  loading.value = true
  setTimeout(() => {
    loading.value = false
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

/* Line clamp for message */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Toast animation */
.fixed.bottom-6.right-6 {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Notification hover effect */
.group:hover {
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

