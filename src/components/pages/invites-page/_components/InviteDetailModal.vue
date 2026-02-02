<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl animate-modal-in">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-secondary/20 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <i class="pi pi-envelope text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Invite Details</h2>
              <p class="text-sm text-secondary">{{ inviteTypeLabel }}</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Content -->
        <div class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Status Badge -->
          <div class="flex justify-center">
            <span
              class="px-4 py-2 text-sm font-medium rounded-full flex items-center gap-2"
              :class="statusBadgeClass"
            >
              <i :class="statusIcon"></i>
              {{ statusLabel }}
            </span>
          </div>

          <!-- Group Info -->
          <div class="p-4 bg-surface rounded-xl border border-secondary/20">
            <div class="flex items-center gap-3 mb-3">
              <Avatar
                v-if="groupAvatarValue"
                :avatar="groupAvatarValue"
                :alt="groupName"
                :size="'lg'"
                :shape="'square'"
                class="ring-2 ring-background"
              ></Avatar>
              <img
                v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(groupName)}&background=random`"
                :alt="groupName"
                class="w-12 h-12 rounded-xl object-cover ring-2 ring-background"
              />
              <div>
                <h3 class="font-semibold text-primary">{{ groupName }}</h3>
                <p class="text-sm text-secondary">Group</p>
              </div>
            </div>
            <p v-if="groupDescription" class="text-sm text-secondary">
              {{ groupDescription }}
            </p>
          </div>

          <!-- Person Info -->
          <div class="p-4 bg-surface rounded-xl border border-secondary/20">
            <div class="flex items-center gap-3">
              <Avatar
                v-if="personAvatarValue"
                :avatar="personAvatarValue"
                :alt="personName"
                :size="'lg'"
                class="ring-2 ring-background"
              ></Avatar>
              <img
                v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(personName)}&background=random`"
                :alt="personName"
                class="w-12 h-12 rounded-full object-cover ring-2 ring-background"
              />
              <div class="flex-1">
                <p class="text-sm text-secondary">{{ personLabel }}</p>
                <h3 class="font-semibold text-primary">{{ personName }}</h3>
              </div>
            </div>
          </div>

          <!-- Sender/Receiver Email -->
          <div v-if="personEmail" class="p-3 bg-background rounded-xl border border-secondary/20">
            <p class="text-sm text-secondary mb-1">{{ personLabel }} email</p>
            <p class="text-primary font-medium">{{ personEmail }}</p>
          </div>

          <!-- Time Info -->
          <div class="grid grid-cols-2 gap-3">
            <div class="p-3 bg-background rounded-xl border border-secondary/20">
              <p class="text-sm text-secondary mb-1">Created</p>
              <p class="text-primary font-medium">{{ formattedCreatedDate }}</p>
            </div>
            <div class="p-3 bg-background rounded-xl border border-secondary/20">
              <p class="text-sm text-secondary mb-1">Status Updated</p>
              <p class="text-primary font-medium">{{ formattedUpdatedDate }}</p>
            </div>
          </div>

          <!-- Response Actions (for incoming pending invites) -->
          <div v-if="canRespond" class="pt-2">
            <p class="text-sm text-secondary mb-3">Would you like to accept or decline this invitation?</p>
            
            <ResponseButtons
              :current-response="currentResponse"
              :loading="loading"
              :disable-actions="false"
              :allow-change-response="true"
              @respond="handleRespond"
              @change-response="handleChangeResponse"
            />
          </div>

          <!-- Cancel Action (for outgoing pending invites) -->
          <div v-if="canCancel" class="pt-2">
            <p class="text-sm text-secondary mb-3">
              This invite is still pending. You can cancel it if you wish.
            </p>
            <button
              @click="showCancelConfirmation = true"
              class="w-full px-4 py-3 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              :disabled="loading || showCancelConfirmation"
            >
              <i class="pi pi-times-circle"></i>
              Cancel Invite
            </button>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            class="px-5 py-2.5 bg-background border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors"
          >
            {{ canRespond ? 'Close' : 'Done' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Cancel Confirmation Modal -->
    <ConfirmationModal
      :is-open="showCancelConfirmation"
      title="Cancel Invite"
      :message="cancelConfirmationMessage"
      icon="pi pi-exclamation-triangle"
      confirm-text="Cancel Invite"
      loading-text="Cancelling..."
      :is-loading="loading"
      :is-destructive="true"
      @close="showCancelConfirmation = false"
      @confirm="handleConfirmCancel"
    />
  </Teleport>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { InviteWithDetails } from '../../../../lib/typings/index.typings'
import ResponseButtons from '../../meeting-page/_components/ResponseButtons.vue'
import ConfirmationModal from './ConfirmationModal.vue'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  invite: InviteWithDetails | null
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'respond', status: 'accepted' | 'declined'): void
  (e: 'cancel', invite: InviteWithDetails): void
}>()

// Cancel confirmation state
const showCancelConfirmation = ref(false)

// Watch for invite status changes to auto-close the modal after cancellation
watch(() => props.invite?.status, (newStatus, oldStatus) => {
  // If status changed from 'pending' to something else and modal was open, close it
  if (oldStatus === 'pending' && newStatus !== 'pending' && showCancelConfirmation.value) {
    showCancelConfirmation.value = false
  }
})

// Computed properties
const inviteTypeLabel = computed(() => {
  if (!props.invite) return 'Invite Details'
  if (props.invite.isIncoming && !props.invite.isOutgoing) {
    return 'Invitation received'
  } else if (!props.invite.isIncoming && props.invite.isOutgoing) {
    return 'Invitation sent'
  }
  return 'Group invitation'
})

const groupName = computed(() => {
  const group = props.invite?.groupDetails
  return (group as any)?.name || 'Unknown Group'
})

const groupAvatar = computed(() => {
  const group = props.invite?.groupDetails
  return (group as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(groupName.value)}&background=random`
})

const groupAvatarValue = computed(() => {
  const group = props.invite?.groupDetails
  return (group as any)?.avatar || null
})

const groupDescription = computed(() => {
  const group = props.invite?.groupDetails
  return (group as any)?.description || ''
})

const personLabel = computed(() => {
  if (!props.invite) return ''
  if (props.invite.isIncoming) {
    return 'From'
  } else {
    return 'To'
  }
})

const personName = computed(() => {
  if (!props.invite) return ''
  if (props.invite.isIncoming) {
    const sender = props.invite.senderDetails
    return (sender as any)?.name || 'Unknown'
  } else {
    const receiver = props.invite.receiverDetails
    return (receiver as any)?.name || 'Unknown'
  }
})

const personAvatar = computed(() => {
  if (!props.invite) return ''
  if (props.invite.isIncoming) {
    const sender = props.invite.senderDetails
    return (sender as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(personName.value)}&background=random`
  } else {
    const receiver = props.invite.receiverDetails
    return (receiver as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(personName.value)}&background=random`
  }
})

const personAvatarValue = computed(() => {
  if (!props.invite) return ''
  if (props.invite.isIncoming) {
    const sender = props.invite.senderDetails
    return (sender as any)?.avatar || null
  } else {
    const receiver = props.invite.receiverDetails
    return (receiver as any)?.avatar || null
  }
})

const personEmail = computed(() => {
  if (!props.invite) return ''
  if (props.invite.isIncoming) {
    const sender = props.invite.senderDetails
    return (sender as any)?.email || ''
  } else {
    const receiver = props.invite.receiverDetails
    return (receiver as any)?.email || ''
  }
})

const currentResponse = computed(() => {
  return props.invite?.status || null
})

const canRespond = computed(() => {
  if (!props.invite) return false
  return props.invite.isIncoming && 
         !props.invite.isOutgoing && 
         props.invite.status === 'pending'
})

const canCancel = computed(() => {
  if (!props.invite) return false
  return props.invite.isOutgoing && 
         !props.invite.isIncoming && 
         props.invite.status === 'pending'
})

const cancelConfirmationMessage = computed(() => {
  if (!props.invite) return ''
  const receiverName = (props.invite.receiverDetails as any)?.name || 'Unknown'
  return `Are you sure you want to cancel this invite to "${receiverName}"? This action cannot be undone.`
})

const statusLabel = computed(() => {
  if (!props.invite) return ''
  return props.invite.status.charAt(0).toUpperCase() + props.invite.status.slice(1)
})

const statusIcon = computed(() => {
  if (!props.invite) return 'pi pi-question'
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
  if (!props.invite) return ''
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

const formattedCreatedDate = computed(() => {
  if (!props.invite?.createdAt) return '-'
  const date = new Date(props.invite.createdAt as string)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  })
})

const formattedUpdatedDate = computed(() => {
  if (!props.invite?.updatedAt) return '-'
  const date = new Date(props.invite.updatedAt as string)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  })
})

// Methods
const close = () => {
  showCancelConfirmation.value = false
  emit('close')
}

const handleRespond = (status: 'accepted' | 'declined') => {
  emit('respond', status)
}

const handleChangeResponse = () => {
  // Allow changing response by re-enabling buttons
}

const handleConfirmCancel = () => {
  if (!props.invite) return
  emit('cancel', props.invite)
  // Parent component will handle the state and close the modal when done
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

