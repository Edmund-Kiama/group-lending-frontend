<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen && meeting"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl animate-modal-in flex flex-col">
        <!-- Header with Group Info -->
        <div class="px-6 py-4 border-b border-secondary/20 flex items-start justify-between shrink-0">
          <div class="flex items-center gap-4">
            <Avatar
              v-if="groupAvatarValue"
              :avatar="groupAvatarValue"
              :alt="groupName"
              :size="'xl'"
              :shape="'square'"
              class="ring-2 ring-background"
            ></Avatar>
            <img
              v-else
              :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(groupName)}&background=random`"
              :alt="groupName"
              class="w-14 h-14 rounded-xl object-cover ring-2 ring-background"
            />
            <div>
              <p class="text-sm text-secondary mb-1">Group Meeting</p>
              <h2 class="text-2xl font-bold text-primary">{{ groupName }}</h2>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Scrollable Content -->
        <div class="flex-1 overflow-y-auto p-6 space-y-6">
          <!-- Loading State -->
          <div v-if="props.loading" class="flex items-center justify-center py-12">
            <div class="text-center">
              <i class="pi pi-spin pi-spinner text-accent text-4xl mb-4"></i>
              <p class="text-secondary">Loading meeting details...</p>
            </div>
          </div>

          <template v-else-if="meeting">
          <!-- Status Badge -->
          <div class="flex items-center gap-2">
            <span
              class="px-3 py-1.5 text-sm font-medium rounded-full flex items-center gap-1.5"
              :class="statusBadgeClass"
            >
              <i :class="statusIcon"></i>
              {{ statusLabel }}
            </span>
            <span v-if="isCreator" class="px-3 py-1.5 text-sm font-medium rounded-full bg-accent/10 text-accent">
              <i class="pi pi-star-fill mr-1"></i>
              You created this
            </span>
          </div>

          <!-- Meeting Details Card -->
          <div class="bg-background/50 rounded-xl p-5 space-y-4">
            <!-- Location -->
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <i class="pi pi-map-marker text-accent text-xl"></i>
              </div>
              <div>
                <p class="text-sm text-secondary">Location</p>
                <p class="text-lg font-semibold text-primary">{{ meeting.location }}</p>
              </div>
            </div>

            <!-- Date & Time -->
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <i class="pi pi-calendar text-accent text-xl"></i>
              </div>
              <div>
                <p class="text-sm text-secondary">Date & Time</p>
                <p class="text-lg font-semibold text-primary">{{ formattedDate }}</p>
                <p class="text-secondary">{{ formattedTime }}</p>
                <p class="text-sm text-secondary/70 mt-1">{{ duration }}</p>
              </div>
            </div>

            <!-- Creator -->
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <i class="pi pi-user text-accent text-xl"></i>
              </div>
              <div>
                <p class="text-sm text-secondary">Organized by</p>
                <div class="flex items-center gap-2 mt-1">
                  <Avatar
                    v-if="creatorAvatarValue"
                    :avatar="creatorAvatarValue"
                    :alt="creatorName"
                    :size="'md'"
                  ></Avatar>
                  <img
                    v-else
                    :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(creatorName)}&background=random`"
                    :alt="creatorName"
                    class="w-8 h-8 rounded-full object-cover"
                  />
                  <span class="text-lg font-semibold text-primary">{{ creatorName }}</span>
                </div>
              </div>
            </div>

            <!-- Notes -->
            <div v-if="meeting.notes" class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <i class="pi pi-file text-accent text-xl"></i>
              </div>
              <div>
                <p class="text-sm text-secondary">Notes</p>
                <p class="text-primary">{{ meeting.notes }}</p>
              </div>
            </div>
          </div>

          <!-- Response Section (for non-creators) -->
          <div v-if="!isPastMeeting" class="bg-background/50 rounded-xl p-5">
            <h3 class="font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-check-circle text-accent"></i>
              Your Response
            </h3>
            <ResponseButtons
              :current-response="userResponse"
              :loading="responding"
              @respond="handleRespond"
            />
          </div>

          <!-- Invitee List -->
          <InviteeList
            :invitees="meeting.invitedUsers || meeting.invited || []"
            :user-response="userResponse"
            :show-summary="true"
            :show-user-response="!isPastMeeting"
            :loading="responding"
            @respond="handleRespond"
          />
          </template>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex items-center justify-between shrink-0">
          <div class="text-sm text-secondary">
            <i class="pi pi-clock mr-1"></i>
            Created {{ formatCreatedAt }}
          </div>
          <div class="flex gap-3">
            <button
              v-if="isCreator"
              @click="$emit('delete', meeting)"
              class="px-4 py-2 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-xl font-medium hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors flex items-center gap-2"
            >
              <i class="pi pi-trash"></i>
              Delete
            </button>
            <button
              @click="close"
              class="px-4 py-2 bg-background border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent hover:text-accent transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import type { MeetingWithDetails, User } from '../../../../lib/typings/index.typings'
import InviteeList from './InviteeList.vue'
import ResponseButtons from './ResponseButtons.vue'
import { useAuthStore } from '@/stores/auth.store'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  meeting: MeetingWithDetails | null
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const authStore = useAuthStore()
const currentUser = authStore.getUser()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'respond', meetingId: string, status: 'accepted' | 'declined'): void
  (e: 'edit', meeting: MeetingWithDetails): void
  (e: 'delete', meeting: MeetingWithDetails): void
}>()

const responding = reactive({
  value: false
})

// Reset responding state when meeting changes or modal closes
watch(() => props.meeting, (newMeeting) => {
  if (!newMeeting) {
    responding.value = false
  }
})

// Computed properties
const groupName = computed(() => {
  return (props.meeting?.groupId as any)?.name || 'Unknown Group'
})

const groupAvatar = computed(() => {
  const group = props.meeting?.groupId as any
  if (group?.avatar) return group.avatar
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(groupName.value)}&background=random`
})

const groupAvatarValue = computed(() => {
  const group = props.meeting?.groupId as any
  return group?.avatar || null
})

const creatorName = computed(() => {
  const creator = props.meeting?.created_by as any
  return creator?.name || 'Unknown'
})

const creatorAvatar = computed(() => {
  const creator = props.meeting?.created_by as any
  if (creator?.avatar) return creator.avatar
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(creatorName.value)}&background=random`
})

const creatorAvatarValue = computed(() => {
  const creator = props.meeting?.created_by as any
  return creator?.avatar || null
})

const isCreator = computed(() => {
  // Use API-provided isCreator flag if available, otherwise check against current user
  if (props.meeting?.isCreator !== undefined) {
    return props.meeting.isCreator
  }
  const creator = props.meeting?.created_by as any
  return creator?._id === currentUser._id
})

const isPastMeeting = computed(() => {
  if (!props.meeting) return false
  const toDate = new Date(props.meeting.time.to as string).getTime()
  const now = Date.now()
  return toDate < now
})

const statusLabel = computed(() => {
  if (!props.meeting) return ''
  const fromDate = new Date(props.meeting.time.from as string).getTime()
  const toDate = new Date(props.meeting.time.to as string).getTime()
  const now = Date.now()

  if (fromDate <= now && toDate >= now) return 'Ongoing'
  if (toDate < now) return 'Past'
  return 'Upcoming'
})

const userResponse = computed(() => {
  // Use API-provided userResponse if available
  if (props.meeting?.userResponse) {
    return props.meeting.userResponse
  }
  // Fallback: find from invited list
  const userInvite = props.meeting?.invited?.find((inv: any) => {
    const userId = inv.userId 
    return userId?._id === currentUser._id || userId === currentUser._id
  })
  
  return userInvite?.status || 'pending'
})

const statusIcon = computed(() => {
  switch (statusLabel.value) {
    case 'Ongoing': return 'pi pi-play'
    case 'Past': return 'pi pi-check'
    default: return 'pi pi-calendar'
  }
})

const statusBadgeClass = computed(() => {
  switch (statusLabel.value) {
    case 'Ongoing': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    case 'Past': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
    default: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  }
})

const formattedDate = computed(() => {
  if (!props.meeting) return ''
  const date = new Date(props.meeting.time.from as string)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const dateStr = date.toDateString()
  const todayStr = today.toDateString()
  const tomorrowStr = tomorrow.toDateString()

  if (dateStr === todayStr) {
    return 'Today'
  } else if (dateStr === tomorrowStr) {
    return 'Tomorrow'
  } else {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  }
})

const formattedTime = computed(() => {
  if (!props.meeting) return ''
  const from = new Date(props.meeting.time.from as string)
  const to = new Date(props.meeting.time.to as string)

  const fromTime = from.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  const toTime = to.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })

  return `${fromTime} - ${toTime}`
})

const duration = computed(() => {
  if (!props.meeting) return ''
  const from = new Date(props.meeting.time.from as string)
  const to = new Date(props.meeting.time.to as string)
  const diffMs = to.getTime() - from.getTime()
  const diffMins = Math.floor(diffMs / 60000)

  if (diffMins < 60) return `${diffMins} minutes`
  const hours = Math.floor(diffMins / 60)
  const mins = diffMins % 60
  return mins > 0 ? `${hours} hour${hours > 1 ? 's' : ''} ${mins} min` : `${hours} hour${hours > 1 ? 's' : ''}`
})

const formatCreatedAt = computed(() => {
  if (!props.meeting?.createdAt) return ''
  const createdDate = new Date(props.meeting.createdAt as string)
  const createdTime = createdDate.getTime()
  const now = Date.now()
  const diffMs = now - createdTime
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'just now'
  if (diffMins < 60) return `${diffMins} min ago`
  if (diffHours < 24) return `${diffHours} hours ago`
  if (diffDays < 7) return `${diffDays} days ago`

  return createdDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
})

// Methods
const handleRespond = (status: 'accepted' | 'declined') => {
  if (!props.meeting) return
  responding.value = true
  emit('respond', props.meeting._id, status)
}

const close = () => {
  emit('close')
}
</script>

<style scoped>
@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.animate-modal-in {
  animation: modalIn 0.2s ease-out;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(var(--color-secondary-rgb), 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(var(--color-secondary-rgb), 0.5);
}
</style>

