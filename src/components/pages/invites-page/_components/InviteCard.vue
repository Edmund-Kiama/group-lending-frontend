<template>
  <div 
    class="bg-surface rounded-xl border transition-all duration-300 cursor-pointer hover:shadow-lg group relative"
    :class="[
      invite.status === 'declined' 
        ? 'border-secondary/20 opacity-75 hover:opacity-100' 
        : 'border-secondary/30 hover:border-accent/50',
      isSelected ? 'ring-2 ring-accent border-accent' : ''
    ]"
    @click="$emit('click', invite)"
  >
    <!-- Selection Checkbox - Similar to notification/meeting page style -->
    <div 
      v-if="showSelection"
      class="absolute top-4 left-2 z-10 shrink-0"
      @click.stop
    >
      <label class="flex items-center cursor-pointer select-none">
        <input 
          type="checkbox" 
          :checked="isSelected"
          @change="$emit('toggle-select', invite._id)"
          class="w-5 h-5 rounded border-secondary/30 text-accent focus:ring-accent cursor-pointer bg-background"
        />
      </label>
    </div>

    <!-- Header with Group Info -->
    <div class="p-4 border-b border-secondary/20 flex items-start justify-between" :class="{ 'pl-10': showSelection }">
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
          <p class="text-sm text-secondary">
            {{ inviteTypeLabel }}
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

    <!-- Invite Details -->
    <div class="p-4 space-y-3">
      <!-- Person Info (Sender/Receiver) -->
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" :class="personIconBgClass">
          <i :class="[personIcon, personIconClass]"></i>
        </div>
        <div>
          <p class="text-sm text-secondary">{{ personLabel }}</p>
          <div class="flex items-center gap-2 mt-1">
            <Avatar
              v-if="personAvatarValue"
              :avatar="personAvatarValue"
              :alt="personName"
              :size="'sm'"
              class="ring-1 ring-secondary/20"
            ></Avatar>
            <img
              v-else
              :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(personName)}&background=random`"
              :alt="personName"
              class="w-6 h-6 rounded-full object-cover ring-1 ring-secondary/20"
            />
            <p class="font-medium text-primary">{{ personName }}</p>
          </div>
        </div>
      </div>

      <!-- Group Description -->
      <div v-if="groupDescription" class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
          <i class="pi pi-info-circle text-accent"></i>
        </div>
        <div>
          <p class="text-sm text-secondary">About this group</p>
          <p class="text-sm text-primary mt-0.5 line-clamp-2">{{ groupDescription }}</p>
        </div>
      </div>

      <!-- Time Info -->
      <div class="flex items-center gap-2 pt-2">
        <i class="pi pi-clock text-sm text-secondary"></i>
        <span class="text-sm text-secondary">{{ relativeTime }}</span>
      </div>
    </div>

    <!-- Footer Actions -->
    <div class="px-4 py-3 border-t border-secondary/20 flex items-center justify-between">
      <!-- Direction Indicator -->
      <div class="flex items-center gap-1 text-sm" :class="directionClass">
        <i :class="invite.isIncoming ? 'pi pi-sign-in' : 'pi pi-sign-out'"></i>
        <span>{{ invite.isIncoming ? 'Received' : 'Sent' }}</span>
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center gap-2">
        <!-- Cancel Button (Only for sender of pending invite) -->
        <button
          v-if="canDelete"
          @click.stop="$emit('cancel', invite)"
          class="px-3 py-1.5 bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
        >
          <i class="pi pi-times-circle"></i>
          Cancel
        </button>
        
        <!-- Action Button -->
        <button
          v-if="showActionButton"
          @click.stop="$emit('action', invite)"
          class="px-3 py-1.5 bg-accent/10 text-accent hover:bg-accent/20 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
        >
          <i :class="actionIcon"></i>
          {{ actionLabel }}
        </button>
      </div>
    </div>

    <!-- Unread/Pending Indicator -->
    <div 
      v-if="hasPendingAction"
      class="absolute top-4 right-4 w-3 h-3 rounded-full bg-yellow-500 animate-pulse"
      title="Pending action required"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { InviteWithDetails } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  invite: InviteWithDetails
  isSelected?: boolean
  showSelection?: boolean
  currentUserId?: string
  showActionButton?: boolean
  actionLabel?: string
  actionIcon?: string
}

const props = withDefaults(defineProps<Props>(), {
  isSelected: false,
  showSelection: false,
  currentUserId: '',
  showActionButton: true,
  actionLabel: 'View Details',
  actionIcon: 'pi pi-eye'
})

defineEmits<{
  (e: 'click', invite: InviteWithDetails): void
  (e: 'action', invite: InviteWithDetails): void
  (e: 'cancel', invite: InviteWithDetails): void
  (e: 'toggle-select', inviteId: string): void
}>()

// Computed properties
const groupName = computed(() => {
  const group = props.invite.groupDetails
  return (group as any)?.name || 'Unknown Group'
})

const groupAvatarValue = computed(() => {
  const group = props.invite.groupDetails
  return (group as any)?.avatar || null
})

const groupAvatar = computed(() => {
  const group = props.invite.groupDetails
  return (group as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(groupName.value)}&background=random`
})

const groupDescription = computed(() => {
  const group = props.invite.groupDetails
  return (group as any)?.description || ''
})

const inviteTypeLabel = computed(() => {
  if (props.invite.isIncoming && !props.invite.isOutgoing) {
    return 'Invitation received'
  } else if (!props.invite.isIncoming && props.invite.isOutgoing) {
    return 'Invitation sent'
  }
  return 'Group invitation'
})

const personLabel = computed(() => {
  if (props.invite.isIncoming) {
    return 'From'
  } else {
    return 'To'
  }
})

const personName = computed(() => {
  if (props.invite.isIncoming) {
    const sender = props.invite.senderDetails
    return (sender as any)?.name || 'Unknown'
  } else {
    const receiver = props.invite.receiverDetails
    return (receiver as any)?.name || 'Unknown'
  }
})

const personAvatarValue = computed(() => {
  if (props.invite.isIncoming) {
    const sender = props.invite.senderDetails
    return (sender as any)?.avatar || null
  } else {
    const receiver = props.invite.receiverDetails
    return (receiver as any)?.avatar || null
  }
})

const personAvatar = computed(() => {
  if (props.invite.isIncoming) {
    const sender = props.invite.senderDetails
    return (sender as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(personName.value)}&background=random`
  } else {
    const receiver = props.invite.receiverDetails
    return (receiver as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(personName.value)}&background=random`
  }
})

const personIcon = computed(() => {
  return props.invite.isIncoming ? 'pi pi-user' : 'pi pi-user-plus'
})

const personIconBgClass = computed(() => {
  return props.invite.isIncoming ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-purple-100 dark:bg-purple-900/30'
})

const personIconClass = computed(() => {
  return props.invite.isIncoming ? 'text-blue-600 dark:text-blue-400' : 'text-purple-600 dark:text-purple-400'
})

const statusLabel = computed(() => {
  return props.invite.status.charAt(0).toUpperCase() + props.invite.status.slice(1)
})

const statusIcon = computed(() => {
  switch (props.invite.status) {
    case 'pending':
      return 'pi pi-clock'
    case 'accepted':
      return 'pi pi-check'
    case 'declined':
      return 'pi pi-times'
    default:
      return 'pi pi-question'
  }
})

const statusBadgeClass = computed(() => {
  switch (props.invite.status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
    case 'accepted':
      return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    case 'declined':
      return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
  }
})

const directionClass = computed(() => {
  if (props.invite.isIncoming) {
    return 'text-blue-600 dark:text-blue-400'
  }
  return 'text-purple-600 dark:text-purple-400'
})

const relativeTime = computed(() => {
  const date = new Date(props.invite.createdAt as string)
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins > -60) return `${Math.abs(diffMins)} min ago`
  if (diffHours > -24) return `${Math.abs(diffHours)} hours ago`
  return `${Math.abs(diffDays)} days ago`
})

const hasPendingAction = computed(() => {
  return props.invite.status === 'pending' && 
         ((props.invite.isIncoming && !props.invite.isOutgoing) || (!props.invite.isIncoming && props.invite.isOutgoing))
})

// Can delete if: current user is sender AND invite is pending
const canDelete = computed(() => {
  const senderId = props.invite.senderId
  const senderIdStr = typeof senderId === 'object' ? senderId._id : senderId
  return senderIdStr === props.currentUserId && props.invite.status === 'pending'
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

