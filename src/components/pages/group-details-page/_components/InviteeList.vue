<template>
  <div class="bg-surface rounded-xl border border-secondary/20 p-4">
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-semibold text-primary flex items-center gap-2">
        <i class="pi pi-users text-accent"></i>
        Invitees ({{ invitees.length }})
      </h3>
      <!-- Response Summary -->
      <div v-if="showSummary" class="flex gap-2 text-xs">
        <span class="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
          <i class="pi pi-check-circle"></i>
          {{ acceptedCount }}
        </span>
        <span class="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">
          <i class="pi pi-clock"></i>
          {{ pendingCount }}
        </span>
        <span class="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full">
          <i class="pi pi-times-circle"></i>
          {{ declinedCount }}
        </span>
      </div>
    </div>

    <!-- Invitee List -->
    <div class="space-y-2 max-h-60 overflow-y-auto">
      <div
        v-for="invitee in invitees"
        :key="(invitee.userId as User)?._id || String(invitee.userId)"
        class="flex items-center justify-between p-2 rounded-lg hover:bg-background/50 transition-colors"
      >
        <!-- User Info -->
        <div class="flex items-center gap-3">
          <!-- Avatar -->
          <div class="relative">
            <Avatar
              v-if="getUserAvatar(invitee) && !getUserAvatar(invitee).startsWith('https://ui-avatars.com')"
              :avatar="getUserAvatar(invitee)"
              :alt="getUserName(invitee)"
              :size="'sm'"
              class="ring-2 ring-background"
            ></Avatar>
            <img
              v-else
              :src="getUserAvatar(invitee)"
              :alt="getUserName(invitee)"
              class="w-10 h-10 rounded-full object-cover ring-2 ring-background"
            />
            <!-- Status Indicator -->
            <span
              class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-surface"
              :class="getStatusColor(getUserStatus(invitee))"
            ></span>
          </div>

          <!-- Name & Email -->
          <div class="min-w-0">
            <p class="font-medium text-primary truncate">
              {{ getUserName(invitee) }}
              <span v-if="isCurrentUser(invitee)" class="text-accent text-xs ml-1">(You)</span>
            </p>
            <p class="text-sm text-secondary truncate">
              {{ getUserEmail(invitee) }}
            </p>
          </div>
        </div>

        <!-- Status Badge -->
        <div class="flex items-center gap-2">
          <span
            class="px-2.5 py-1 text-xs font-medium rounded-full flex items-center gap-1.5"
            :class="getStatusBadgeClass(invitee.status)"
          >
            <i :class="getStatusIcon(invitee.status)"></i>
            {{ capitalizeFirst(invitee.status) }}
          </span>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="invitees.length === 0" class="text-center py-8">
        <i class="pi pi-users text-4xl text-secondary/30 mb-2"></i>
        <p class="text-secondary">No invitees yet</p>
      </div>
    </div>

    <!-- Current User Response (if viewing own status) -->
    <div v-if="userResponse !== null && showUserResponse" class="mt-4 pt-4 border-t border-secondary/20">
      <p v-if="userResponse === 'pending'" class="text-sm text-secondary mb-2">Your response:</p>
      <p v-else class="text-sm text-secondary mb-2">Change response:</p>
      <div class="flex gap-2">
        <button
          v-if="userResponse !== 'accepted'"
          @click="$emit('respond', 'accepted')"
          class="flex-1 px-3 py-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-lg text-sm font-medium hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors flex items-center justify-center gap-1.5"
          :disabled="loading?.value"
        >
        <i v-if="loading?.value" class="pi pi-spin pi-spinner"></i>
          <div v-else><i class="pi pi-check"></i>
            Accept</div>
        </button>
        <button
          v-if="userResponse !== 'declined'"
          @click="$emit('respond', 'declined')"
          class="flex-1 px-3 py-2 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-lg text-sm font-medium hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors flex items-center justify-center gap-1.5"
          :disabled="loading?.value"
        >
        <i v-if="loading?.value" class="pi pi-spin pi-spinner"></i>
         <div v-else>
          <i class="pi pi-times"></i>
          Decline
         </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { User, MeetingInvitedUser } from '../../../../lib/typings/index.typings'
import { currentUser } from '../../../../lib/mockData'
import Avatar from '@/components/ui/Avatar.vue'

// Props
interface Props {
  invitees: MeetingInvitedUser[]
  userResponse?: 'pending' | 'accepted' | 'declined' | null
  showSummary?: boolean
  showUserResponse?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  userResponse: null,
  showSummary: true,
  showUserResponse: false,
  loading: false
})

// Emits
defineEmits<{
  (e: 'respond', status: 'accepted' | 'declined'): void
}>()

// Computed counts
const acceptedCount = computed(() => props.invitees.filter(i => i.status === 'accepted').length)
const pendingCount = computed(() => props.invitees.filter(i => i.status === 'pending').length)
const declinedCount = computed(() => props.invitees.filter(i => i.status === 'declined').length)

// Helper functions
const getUserName = (invitee: MeetingInvitedUser): string => {
  const user = invitee.userId as User
  if (typeof user === 'object' && user !== null) {
    return user.name || 'Unknown User'
  }
  return 'Unknown User'
}

const getUserEmail = (invitee: MeetingInvitedUser): string => {
  const user = invitee.userId as User
  if (typeof user === 'object' && user !== null) {
    return user.email || ''
  }
  return ''
}

const getUserAvatar = (invitee: MeetingInvitedUser): string => {
  const user = invitee.userId as User
  if (typeof user === 'object' && user !== null) {
    return user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`
  }
  return `https://ui-avatars.com/api/?name=Unknown&background=random`
}

const getUserStatus = (invitee: MeetingInvitedUser): string => {
  const user = invitee.userId as User
  if (typeof user === 'object' && user !== null) {
    return user.status || 'offline'
  }
  return 'offline'
}

const isCurrentUser = (invitee: MeetingInvitedUser): boolean => {
  const user = invitee.userId as User
  if (typeof user === 'object' && user !== null) {
    return user._id === currentUser._id
  }
  return String(invitee.userId) === currentUser._id
}

const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    online: 'bg-green-500',
    away: 'bg-yellow-500',
    offline: 'bg-gray-400'
  }
  return colors[status] || 'bg-gray-400'
}

const getStatusBadgeClass = (status: string): string => {
  const classes: Record<string, string> = {
    accepted: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    declined: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  }
  return classes[status] || 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
}

const getStatusIcon = (status: string): string => {
  const icons: Record<string, string> = {
    accepted: 'pi pi-check',
    pending: 'pi pi-clock',
    declined: 'pi pi-times'
  }
  return icons[status] || 'pi pi-circle'
}

const capitalizeFirst = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
</script>

