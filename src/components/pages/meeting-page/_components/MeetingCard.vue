<template>
  <div 
    class="bg-surface pl-2 pt-2 rounded-xl border transition-all duration-300 cursor-pointer hover:shadow-lg group relative"
    :class="[
      isPast 
        ? 'border-secondary/20 opacity-75 hover:opacity-100' 
        : 'border-secondary/30 hover:border-accent/50',
      isSelected ? 'ring-2 ring-accent border-accent' : ''
    ]"
  >

  <div 
      v-if="showSelection"
      class="absolute top-4 left-2 z-10 shrink-0"
      @click.stop
    >
      <label class="flex items-center cursor-pointer select-none">
        <input 
          type="checkbox" 
          :checked="isSelected"
          @change="$emit('toggle-select', meeting._id)"
          class="w-5 h-5 rounded border-secondary/30 text-accent focus:ring-accent cursor-pointer bg-background"
        />
      </label>
    </div>
   

    <!-- Card Content (click triggers meeting detail) -->
    <div @click="handleCardClick">
      <!-- Header with Group Info -->
      <div class="p-4 border-b border-secondary/20 flex items-start justify-between" :class="{ 'pl-0': showSelection }">
        <!-- Selection Checkbox - Similar to notification page style -->
 
        <div class="flex items-start gap-3 flex-1 min-w-0">

          <!-- Group Avatar -->
          <Avatar
            v-if="groupAvatarValue"
            :avatar="groupAvatarValue"
            :alt="groupName"
            :size="'lg'"
            :shape="'square'"
            class="ring-2 ring-background shrink-0"
          ></Avatar>
          <img
            v-else
            :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(groupName)}&background=random`"
            :alt="groupName"
            class="w-12 h-12 rounded-xl object-cover ring-2 ring-background shrink-0"
          />
          <div class="min-w-0 flex-1">
            <h3 class="font-semibold text-primary group-hover:text-accent transition-colors truncate">
              {{ groupName }}
            </h3>
            <p class="text-sm text-secondary truncate">
              Created by {{ creatorName }}
            </p>
          </div>
        </div>

        <!-- Status Badge -->
        <span
          class="px-2.5 py-1 text-xs font-medium rounded-full flex items-center gap-1 ml-2 flex-shrink-0"
          :class="statusBadgeClass"
        >
          <i :class="statusIcon"></i>
          {{ statusLabel }}
        </span>
      </div>

      <!-- Meeting Details -->
      <div class="p-4 space-y-3">
        <!-- Location -->
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <i class="pi pi-map-marker text-accent"></i>
          </div>
          <div class="min-w-0">
            <p class="text-sm text-secondary">Location</p>
            <p class="font-medium text-primary truncate">{{ meeting.location }}</p>
          </div>
        </div>

        <!-- Date & Time -->
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <i class="pi pi-calendar text-accent"></i>
          </div>
          <div>
            <p class="text-sm text-secondary">Date & Time</p>
            <p class="font-medium text-primary">{{ formattedDate }}</p>
            <p class="text-sm text-secondary">{{ formattedTime }}</p>
          </div>
        </div>

        <!-- Invitee Summary -->
        <div class="flex items-center gap-2 pt-2">
          <div class="flex -space-x-2">
            <div
              v-for="(invitee, index) in displayedInvitees"
              :key="index"
              class="w-7 h-7 rounded-full border-2 border-surface object-cover bg-surface overflow-hidden"
            >
              <Avatar
                v-if="getAvatarValue(invitee)"
                :avatar="getAvatarValue(invitee)"
                :alt="getName(invitee)"
                :size="'sm'"
              ></Avatar>
              <img
                v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(getName(invitee))}&background=random`"
                :alt="getName(invitee)"
                class="w-full h-full object-cover"
              />
            </div>
            <div
              v-if="remainingCount > 0"
              class="w-7 h-7 rounded-full border-2 border-surface bg-surface flex items-center justify-center text-xs text-secondary font-medium"
            >
              +{{ remainingCount }}
            </div>
          </div>
          <span class="text-sm text-secondary ml-2">
            <span class="font-medium text-primary">{{ acceptedCount }}</span> going
          </span>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="px-4 py-3 border-t border-secondary/20 flex items-center justify-between">
        <!-- Time Info -->
        <div class="text-sm text-secondary">
          <i class="pi pi-clock mr-1"></i>
          {{ relativeTime }}
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center gap-2">
          <!-- Delete Button (Only for creator) -->
          <button
            v-if="meeting.isCreator && showDeleteButton"
            @click.stop="$emit('delete', meeting)"
            class="px-3 py-1.5 bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
          >
            <i class="pi pi-trash"></i>
            Delete
          </button>
          
          <!-- View Details Button -->
          <button
            v-if="showActionButton"
            @click.stop="$emit('action', meeting)"
            class="px-3 py-1.5 bg-accent/10 text-accent hover:bg-accent/20 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
          >
            <i :class="actionIcon"></i>
            {{ actionLabel }}
          </button>
        </div>
      </div>

      <!-- Unread Indicator -->
      <div 
        v-if="hasUnread"
             class="absolute top-4 right-4 w-3 h-3 rounded-full bg-green-500 animate-pulse"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MeetingWithDetails, User } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  meeting: MeetingWithDetails
  isSelected?: boolean
  showSelection?: boolean
  showDeleteButton?: boolean
  showActionButton?: boolean
  actionLabel?: string
  actionIcon?: string
}

const props = withDefaults(defineProps<Props>(), {
  isSelected: false,
  showSelection: false,
  showDeleteButton: true,
  showActionButton: true,
  actionLabel: 'View Details',
  actionIcon: 'pi pi-eye'
})

const emit = defineEmits<{
  (e: 'click', meeting: MeetingWithDetails): void
  (e: 'action', meeting: MeetingWithDetails): void
  (e: 'delete', meeting: MeetingWithDetails): void
  (e: 'toggle-select', meetingId: string): void
}>()

// Handle card click - open meeting detail
const handleCardClick = () => {
  emit('click', props.meeting)
}

// Computed properties
const groupName = computed(() => {
  const group = props.meeting.groupId
  return (group as any)?.name || 'Unknown Group'
})

const groupAvatar = computed(() => {
  const group = props.meeting.groupId
  return (group as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(groupName.value)}&background=random`
})

const groupAvatarValue = computed(() => {
  const group = props.meeting.groupId
  return (group as any)?.avatar || null
})

const creatorName = computed(() => {
  const creator = props.meeting.created_by
  return (creator as any)?.name || 'Unknown'
})

const isPast = computed(() => {
  const toDate = new Date(props.meeting.time.to as string)
  return toDate < new Date()
})

const isUpcoming = computed(() => {
  const fromDate = new Date(props.meeting.time.from as string)
  return fromDate > new Date()
})

const isOngoing = computed(() => {
  const now = new Date()
  const fromDate = new Date(props.meeting.time.from as string)
  const toDate = new Date(props.meeting.time.to as string)
  return fromDate <= now && toDate >= now
})

const statusLabel = computed(() => {
  if (isOngoing.value) return 'Ongoing'
  if (isPast.value) return 'Past'
  return 'Upcoming'
})

const statusIcon = computed(() => {
  if (isOngoing.value) return 'pi pi-play'
  if (isPast.value) return 'pi pi-check'
  return 'pi pi-calendar'
})

const statusBadgeClass = computed(() => {
  if (isOngoing.value) {
    return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  }
  if (isPast.value) {
    return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
  }
  return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
})

const formattedDate = computed(() => {
  const date = new Date(props.meeting.time.from as string)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.toDateString() === today.toDateString()) {
    return 'Today'
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow'
  } else {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  }
})

const formattedTime = computed(() => {
  const from = new Date(props.meeting.time.from as string)
  const to = new Date(props.meeting.time.to as string)
  
  const fromTime = from.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  const toTime = to.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  
  return `${fromTime} - ${toTime}`
})

const relativeTime = computed(() => {
  const date = new Date(props.meeting.time.from as string)
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (isOngoing.value) {
    return 'Happening now'
  }
  if (isPast.value) {
    if (diffMins >= -60) return `${Math.abs(diffMins)} min ago`
    if (diffHours >= -24) return `${Math.abs(diffHours)} hours ago`
    return `${Math.abs(diffDays)} days ago`
  } else {
    if (diffMins < 60) return `in ${diffMins} min`
    if (diffHours < 24) return `in ${diffHours} hours`
    return `in ${diffDays} days`
  }
})

const acceptedCount = computed(() => {
  return props.meeting.invited?.filter(i => i.status === 'accepted').length || 0
})

const displayedInvitees = computed(() => {
  return props.meeting.invited?.slice(0, 4) || []
})

const remainingCount = computed(() => {
  const total = props.meeting.invited?.length || 0
  return Math.max(0, total - 4)
})

const hasUnread = computed(() => {
  // Don't show unread indicator for meetings you created
  return props.meeting.userResponse === 'pending' && !isPast.value
})

// Helper functions
const getAvatar = (invitee: { userId: User; status: string }): string => {
  const user = invitee.userId as User
  return user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random`
}

const getAvatarValue = (invitee: { userId: User | string; status: string }): string | null => {
  const user = invitee.userId as User
  return user?.avatar || null
}

const getName = (invitee: { userId: User; status: string }): string => {
  const user = invitee.userId as User
  return user?.name || 'Unknown'
}
</script>

