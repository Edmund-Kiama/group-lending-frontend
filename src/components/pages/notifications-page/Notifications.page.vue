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
          :loading="isLoading"
          @mark-all-as-read="markAllAsRead"
        />
      </div>

      <!-- Selection Toolbar -->
      <Transition name="slide-down">
        <div 
          v-if="selectedIds.size > 0" 
          class="px-6 py-3 bg-accent/10 border-y border-accent/20 mb-4 sticky top-0 z-40"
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
                @click="markSelectedAsRead"
                class="px-3 py-1.5 text-sm rounded-lg bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 transition-colors"
              >
                <i class="pi pi-envelope-open mr-1"></i>
                Mark as Read
              </button>
              <button 
                @click="markSelectedAsUnread"
                class="px-3 py-1.5 text-sm rounded-lg bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 transition-colors"
              >
                <i class="pi pi-envelope mr-1"></i>
                Mark as Unread
              </button>
              <button 
                @click="deleteSelected"
                class="px-3 py-1.5 text-sm rounded-lg bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 transition-colors"
              >
                <i class="pi pi-trash mr-1"></i>
                Delete
              </button>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Notifications List -->
      <div class="px-6 pb-8">
        <NotificationList
          :loading="isLoading"
          :notifications="filteredNotifications"
          :has-more="hasMoreNotifications"
          :search-query="searchQuery"
          :load-more-loading="isLoadingMore"
          :selected-ids="selectedIds"
          @item-click="handleNotificationClick"
          @toggle-read="toggleReadStatus"
          @delete="deleteNotification"
          @load-more="loadMore"
          @toggle-select="toggleSelect"
          @toggle-select-all="toggleSelectAll"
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
import { ref, computed, reactive, watch, onMounted } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import {
  useUserNotifications,
  markAllAsRead as markAllAsReadApi,
  toggleNotificationReadStatus,
  deleteNotification as deleteNotificationApi,
  deleteMultipleNotifications,
  toggleMultipleNotificationsReadStatus
} from '../../../lib/apis/notification/get-user-notifications.api'
import type { Notification } from '../../../lib/typings/index.typings'
import type { NotificationFilters as NotificationFiltersTypes } from '../../../lib/apis/notification/get-user-notifications.api'
import { debounce } from '../../../helper'

// Import components
import NotificationHeader from './_components/NotificationHeader.vue'
import NotificationFilters from './_components/NotificationFilters.vue'
import NotificationList from './_components/NotificationList.vue'

// Query Client
const queryClient = useQueryClient()

// State
const searchQuery = ref('')
const debouncedSearchQuery = ref('')
const activeFilter = ref('all')
const currentPage = ref(1)
const notificationsPerPage = 20

// Debounce the search query (500ms delay after user stops typing)
const updateDebouncedSearch = debounce((value: string) => {
  debouncedSearchQuery.value = value
}, 500)

// Watch for search query changes and update debounced version
watch(searchQuery, (newValue) => {
  updateDebouncedSearch(newValue)
})

// Selection state
const selectedIds = ref<Set<string>>(new Set())

// Toast
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Get current filter params
function getCurrentFilters(): NotificationFiltersTypes {
  const f: NotificationFiltersTypes = {
    page: currentPage.value,
    limit: notificationsPerPage
  }

  if (debouncedSearchQuery.value) {
    f.search = debouncedSearchQuery.value
  }

  switch (activeFilter.value) {
    case 'unread':
      f.isRead = false
      break
    case 'group':
      f.type = 'GROUP_CREATED,GROUP_MEMBER_ADDED,GROUP_INVITE_CREATED,GROUP_INVITE_DECLINED,GROUP_INVITE_ACCEPTED'
      break
    case 'meeting':
      f.type = 'GROUP_MEETING_CREATED,GROUP_MEETING_INVITATION,GROUP_MEETING_ACCEPTED,GROUP_MEETING_DECLINED'
      break
    case 'election':
      f.type = 'POSITION_CREATED,POSITION_DELETED,ELECTION_CREATED,ELECTION_DELETED,CANDIDATE_NOMINATED'
      break
    case 'system':
      f.type = 'USER_CREATION,ADMIN_CREATION'
      break
  }

  return f
}

// Fetch notifications with reactive filters
const { 
  data: responseData, 
  isLoading,
  refetch
} = useUserNotifications(() => getCurrentFilters())

// Fetch counts
const countsData = computed(() => {
  const data = responseData.value as any
  return data?.counts || {}
})

// Notifications list
const notifications = computed(() => {
  const data = responseData.value as any
  return data?.data || []
})

// Total count
const totalCount = computed(() => {
  return countsData.value?.total || 0
})

// Has more
const hasMoreNotifications = computed(() => {
  const loaded = (currentPage.value - 1) * notificationsPerPage + notifications.value.length
  return loaded < totalCount.value
})

const isLoadingMore = ref(false)

// Filter tabs
const filterTabs = computed(() => {
  const c = countsData.value as any
  return [
    { id: 'all', label: 'All', icon: 'pi pi-list', count: c.total || 0 },
    { id: 'unread', label: 'Unread', icon: 'pi pi-envelope', count: c.unread || 0 },
    { id: 'group', label: 'Groups', icon: 'pi pi-users', count: c.group || 0 },
    { id: 'meeting', label: 'Meetings', icon: 'pi pi-calendar-clock', count: c.meeting || 0 },
    { id: 'election', label: 'Elections', icon: 'pi pi-check-square', count: c.election || 0 },
    { id: 'system', label: 'System', icon: 'pi pi-cog', count: c.system || 0 }
  ]
})

// Unread count
const unreadCount = computed(() => {
  const counts = countsData.value as any
  return counts?.unread || 0
})

// Filtered notifications
const filteredNotifications = computed(() => {
  let result = [...notifications.value]

  if (debouncedSearchQuery.value) {
    const query = debouncedSearchQuery.value.toLowerCase()
    result = result.filter(n =>
      n.message.toLowerCase().indexOf(query) >= 0 ||
      n.type.toLowerCase().indexOf(query) >= 0
    )
  }

  result.sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0
    return dateB - dateA
  })

  return result
})

// Toggle read status mutation
const toggleReadStatusMutation = useMutation({
  mutationFn: (notificationId: string) => {
    return toggleNotificationReadStatus(notificationId)
  },
  onSuccess: (data) => {
    queryClient.invalidateQueries({ queryKey: ['notifications'] })
    const message = data.data.isRead 
      ? 'Notification marked as read' 
      : 'Notification marked as unread'
    showToast(message, 'success')
  },
  onError: () => {
    showToast('Failed to update notification', 'error')
  }
})

// Delete notification mutation
const deleteNotificationMutation = useMutation({
  mutationFn: (notificationId: string) => {
    return deleteNotificationApi(notificationId)
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['notifications'] })
    showToast('Notification deleted', 'success')
  },
  onError: () => {
    showToast('Failed to delete notification', 'error')
  }
})

// Bulk delete mutation
const deleteMultipleMutation = useMutation({
  mutationFn: (notificationIds: string[]) => {
    return deleteMultipleNotifications(notificationIds)
  },
  onSuccess: (data) => {
    queryClient.invalidateQueries({ queryKey: ['notifications'] })
    selectedIds.value.clear()
    showToast(data.message, 'success')
  },
  onError: () => {
    showToast('Failed to delete notifications', 'error')
  }
})

// Bulk toggle read status mutation
const toggleMultipleMutation = useMutation({
  mutationFn: ({ notificationIds, isRead }: { notificationIds: string[]; isRead: boolean }) => {
    return toggleMultipleNotificationsReadStatus(notificationIds, isRead)
  },
  onSuccess: (data) => {
    queryClient.invalidateQueries({ queryKey: ['notifications'] })
    selectedIds.value.clear()
    showToast(data.message, 'success')
  },
  onError: () => {
    showToast('Failed to update notifications', 'error')
  }
})

// Selection actions
const toggleSelect = (id: string) => {
  if (selectedIds.value.has(id)) {
    selectedIds.value.delete(id)
  } else {
    selectedIds.value.add(id)
  }
  // Trigger reactivity
  selectedIds.value = new Set(selectedIds.value)
}

const toggleSelectAll = () => {
  if (selectedIds.value.size === filteredNotifications.value.length) {
    selectedIds.value.clear()
  } else {
    filteredNotifications.value.forEach(n => {
      selectedIds.value.add(n._id)
    })
  }
  selectedIds.value = new Set(selectedIds.value)
}

const selectAllVisible = () => {
  filteredNotifications.value.forEach(n => {
    selectedIds.value.add(n._id)
  })
  selectedIds.value = new Set(selectedIds.value)
}

const clearSelection = () => {
  selectedIds.value.clear()
  selectedIds.value = new Set()
}

const markSelectedAsRead = () => {
  const ids = Array.from(selectedIds.value)
  toggleMultipleMutation.mutate({ notificationIds: ids, isRead: true })
}

const markSelectedAsUnread = () => {
  const ids = Array.from(selectedIds.value)
  toggleMultipleMutation.mutate({ notificationIds: ids, isRead: false })
}

const deleteSelected = () => {
  const ids = Array.from(selectedIds.value)
  deleteMultipleMutation.mutate(ids)
}

// Actions
const handleNotificationClick = (notification: Notification) => {
  if (!notification.isRead) {
    toggleReadStatus(notification)
  }
}

const toggleReadStatus = (notification: Notification) => {
  toggleReadStatusMutation.mutate(notification._id)
}

const markAllAsRead = () => {
  markAllAsReadApi()
    .then(() => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
      showToast('All notifications marked as read', 'success')
    })
    .catch(() => {
      showToast('Failed to mark all notifications as read', 'error')
    })
}

const deleteNotification = (_id: string) => {
  deleteNotificationMutation.mutate(_id)
}

const loadMore = () => {
  if (isLoadingMore.value || !hasMoreNotifications.value) return
  
  isLoadingMore.value = true
  currentPage.value++
  
  queryClient.invalidateQueries({ queryKey: ['notifications', 'user'] }).then(() => {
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

// Watch for filter changes to refetch
watch([activeFilter, debouncedSearchQuery], () => {
  currentPage.value = 1
  refetch()
  clearSelection()
})

onMounted(() => {
  // Initial data fetch is handled by useQuery
})
</script>

<style scoped>
* {
  transition-property: background-color, border-color, color;
  transition-duration: 150ms;
  transition-timing-function: ease-in-out;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

:deep(.group:hover) {
  transform: translateY(-2px);
}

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

