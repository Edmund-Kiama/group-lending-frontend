<template>
  <div 
    class="group bg-surface rounded-xl p-4 shadow-sm border transition-all duration-200 cursor-pointer"
    :class="notification.isRead 
      ? 'border-secondary/20 opacity-75 hover:opacity-100' 
      : 'border-accent/30 bg-accent/5 hover:border-accent/50'"
    @click="emit('click', notification)"
  >
    <div class="flex items-start gap-4">
      <!-- Selection Checkbox -->
      <div 
        class="shrink-0 mt-1"
        @click.stop
      >
        <label class="flex items-center cursor-pointer select-none">
          <input 
            type="checkbox" 
            :checked="isSelected"
            @change="emit('toggleSelect', notification._id)"
            class="w-5 h-5 rounded border-secondary/30 text-accent focus:ring-accent cursor-pointer bg-background"
          />
        </label>
      </div>

      <!-- Icon -->
      <div 
        class="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
        :class="iconBgClass"
      >
        <i :class="[notificationIcon, 'text-lg']"></i>
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p 
              class="font-medium text-primary"
              :class="{ 'font-bold': !notification.isRead }"
            >
              {{ notificationTitle }}
            </p>
            <p class="text-secondary mt-1 line-clamp-2">{{ notification.message }}</p>
          </div>
          <!-- Unread indicator -->
          <div 
            v-if="!notification.isRead"
            class="w-3 h-3 rounded-full bg-accent shrink-0 mt-1"
          ></div>
        </div>

        <!-- Footer -->
        <div class="flex items-center gap-4 mt-3">
          <span class="text-sm text-secondary">
            <i class="pi pi-clock mr-1"></i>
            {{ formattedTime }}
          </span>
          <span 
            class="text-xs px-2 py-1 rounded-full"
            :class="badgeClass"
          >
            {{ notificationCategory }}
          </span>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-col gap-2">
        <button 
          @click.stop="emit('toggleRead', notification)"
          class="p-2 rounded-lg text-secondary hover:bg-background transition-colors"
          :class="{ 'hover:text-accent': notification.isRead, 'hover:text-success': !notification.isRead }"
          :title="notification.isRead ? 'Mark as unread' : 'Mark as read'"
        >
          <i :class="notification.isRead ? 'pi pi-envelope' : 'pi pi-inbox'"></i>
        </button>
        <button 
          @click.stop="emit('delete', notification._id)"
          class="p-2 rounded-lg text-secondary hover:bg-background hover:text-destructive transition-colors"
          title="Delete"
        >
          <i class="pi pi-trash"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Notification } from '../../../../lib/typings/index.typings'

interface Props {
  notification: Notification
  isSelected?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isSelected: false
})

const emit = defineEmits<{
  (e: 'click', notification: Notification): void
  (e: 'toggleRead', notification: Notification): void
  (e: 'delete', id: string): void
  (e: 'toggleSelect', id: string): void
}>()

// Notification icon mapping
const iconMap: Record<string, string> = {
  GROUP_CREATED: 'pi pi-users',
  GROUP_MEMBER_ADDED: 'pi pi-user-plus',
  GROUP_INVITE_CREATED: 'pi pi-send',
  GROUP_INVITE_DECLINED: 'pi pi-times-circle',
  GROUP_INVITE_ACCEPTED: 'pi pi-check',
  GROUP_MEETING_CREATED: 'pi pi-calendar-plus',
  GROUP_MEETING_INVITATION: 'pi pi-calendar-clock',
  GROUP_MEETING_ACCEPTED: 'pi pi-check-circle',
  GROUP_MEETING_DECLINED: 'pi pi-times-circle',
  POSITION_CREATED: 'pi pi-bookmark',
  POSITION_DELETED: 'pi pi-times',
  ELECTION_CREATED: 'pi pi-check-square',
  ELECTION_DELETED: 'pi pi-times',
  CANDIDATE_NOMINATED: 'pi pi-star',
  USER_CREATION: 'pi pi-user',
  ADMIN_CREATION: 'pi pi-shield'
}

const iconBgMap: Record<string, string> = {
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

const badgeClassMap: Record<string, string> = {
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

// Computed properties
const notificationIcon = computed(() => iconMap[props.notification.type] || 'pi pi-bell')
const iconBgClass = computed(() => iconBgMap[props.notification.type] || 'bg-secondary/10 text-secondary')
const notificationTitle = computed(() => titleMap[props.notification.type] || 'Notification')
const notificationCategory = computed(() => {
  const type = props.notification.type
  if (type.indexOf('GROUP') !== -1) return 'Group'
  if (type.indexOf('MEETING') !== -1) return 'Meeting'
  if (type.indexOf('POSITION') !== -1 || type.indexOf('ELECTION') !== -1 || type === 'CANDIDATE_NOMINATED') return 'Election'
  if (type === 'USER_CREATION' || type === 'ADMIN_CREATION') return 'System'
  return 'General'
})
const badgeClass = computed(() => badgeClassMap[props.notification.type] || 'bg-secondary/20 text-secondary')

const formattedTime = computed(() => {
  const dateString = props.notification.createdAt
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
})
</script>

<style scoped>
/* Line clamp for message */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

