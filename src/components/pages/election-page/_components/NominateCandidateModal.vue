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
            <div class="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <i class="pi pi-user-plus text-green-600 text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Nominate Candidate</h2>
              <p class="text-sm text-secondary">Select a member and position</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Modal Content -->
        <div class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Election Info -->
          <div 
            v-if="electionName"
            class="p-3 bg-surface rounded-xl border border-secondary/20 flex items-center gap-3"
          >
            <div class="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <i class="pi pi-bars text-purple-600"></i>
            </div>
            <div class="flex-1">
              <p class="font-medium text-primary">{{ electionName }}</p>
              <p class="text-sm text-secondary">Nominating for this election</p>
            </div>
          </div>

          <!-- Position Selection -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Select Position <span class="text-red-500">*</span>
            </label>
            <select
              v-model="selectedPositionId"
              required
              class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-colors"
            >
              <option value="">-- Choose a position --</option>
              <option 
                v-for="position in positions" 
                :key="position._id" 
                :value="position._id"
              >
                {{ position.position }}
              </option>
            </select>
            <p v-if="positions.length === 0 && !loading" class="text-sm text-secondary mt-2">
              No positions available for this election
            </p>
          </div>

          <!-- Selected Member Display -->
          <div v-if="selectedMember">
            <label class="block text-sm font-medium text-white mb-2">
              Selected Candidate
            </label>
            <div class="p-3 bg-accent/50 border border-green-200 rounded-xl flex items-center gap-3">
              <Avatar
                v-if="getMemberAvatar(selectedMember)"
                :avatar="getMemberAvatar(selectedMember)"
                :alt="getMemberName(selectedMember)"
                size="lg"
                class="rounded-full"
              ></Avatar>
              <img
                v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(getMemberName(selectedMember))}&background=22c55e&color=fff`"
                :alt="getMemberName(selectedMember)"
                class="w-12 h-12 rounded-full"
              />
              <div class="flex-1">
                <p class="font-medium ">{{ getMemberName(selectedMember) }}</p>
                <p class="text-sm ">{{ getMemberEmail(selectedMember) }}</p>
              </div>
              <button 
                @click="selectedMemberId = ''; selectedMemberId = null"
                class="p-2 rounded-lg text-white hover:bg-green-100 hover:text-red-500 transition-colors"
              >
                <i class="pi pi-times "></i>
              </button>
            </div>
          </div>

          <!-- Group Members List (when no member selected) -->
          <div v-if="!selectedMember">
            <label class="block text-sm font-medium text-primary mb-2">
              Select Member <span class="text-red-500">*</span>
            </label>
            
            <!-- Loading State -->
            <div v-if="loading" class="flex items-center justify-center py-8">
              <i class="pi pi-spin pi-spinner text-accent text-2xl"></i>
            </div>

            <!-- Empty State -->
            <div v-else-if="availableMembers.length === 0" class="text-center py-8 text-secondary">
              <i class="pi pi-users text-3xl mb-2"></i>
              <p>No available members to nominate</p>
              <p class="text-sm">All members may have already been nominated</p>
            </div>

            <!-- Members List -->
            <div v-else class="space-y-2 max-h-60 overflow-y-auto">
              <div
                v-for="member in availableMembers"
                :key="member._id"
                @click="selectedMemberId = getMemberUserId(member)"
                class="p-3 border border-secondary/20 rounded-xl cursor-pointer hover:bg-muted/50 hover:border-green-500/50 transition-all"
                :class="{ 'bg-green-50 border-green-500': selectedMemberId === getMemberUserId(member) }"
              >
                <div class="flex items-center gap-3">
                  <Avatar
                    v-if="getMemberAvatar(member)"
                    :avatar="getMemberAvatar(member)"
                    :alt="getMemberName(member)"
                    size="md"
                    class="rounded-full"
                  ></Avatar>
                  <img
                    v-else
                    :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(getMemberName(member))}&background=random`"
                    :alt="getMemberName(member)"
                    class="w-10 h-10 rounded-full"
                  />
                  <div class="flex-1">
                    <p class="font-medium text-primary">{{ getMemberName(member) }}</p>
                    <p class="text-sm text-secondary">{{ getMemberEmail(member) }}</p>
                  </div>
                  <div 
                    class="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                    :class="selectedMemberId === getMemberUserId(member) ? 'border-green-500 bg-green-500' : 'border-secondary/30'"
                  >
                    <i v-if="selectedMemberId === getMemberUserId(member)" class="pi pi-check text-white text-xs"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            :disabled="loading"
            class="px-5 py-2.5 bg-background border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            @click="handleNominate"
            :disabled="!canNominate || loading"
            class="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="loading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-check"></i>
              Nominate Candidate
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Position, GroupMemberWithUser, CandidateWithDetails, User } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  electionId: string
  electionName?: string
  positions: Position[]
  members: GroupMemberWithUser[]
  existingCandidates: CandidateWithDetails[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'nominate', data: { electionId: string; positionId: string; userId: string }): void
}>()

// State
const selectedPositionId = ref('')
const selectedMemberId = ref('')

// Helper function to get user ID from a member or candidate
const getUserId = (user: User | string | undefined): string | null => {
  if (!user) return null
  if (typeof user === 'string') return user
  return user._id || null
}

// Helper to get user ID from a member object (handles both nested and flat structures)
const getMemberUserId = (member: any): string | null => {
  if (!member) return null
  // Check if user is nested under 'user' property
  if (member.user && typeof member.user === 'object') {
    return member.user._id || null
  }
  // Otherwise, user properties are directly on the member
  return member._id || null
}

// Helper to get user name from a member object
const getMemberName = (member: any): string => {
  if (!member) return 'Unknown'
  if (member.user && typeof member.user === 'object') {
    return member.user.name || 'Unknown'
  }
  return member.name || 'Unknown'
}

// Helper to get user email from a member object
const getMemberEmail = (member: any): string => {
  if (!member) return ''
  if (member.user && typeof member.user === 'object') {
    return member.user.email || ''
  }
  return member.email || ''
}

// Helper to get user avatar from a member object
const getMemberAvatar = (member: any): string | undefined => {
  if (!member) return undefined
  if (member.user && typeof member.user === 'object') {
    return member.user.avatar
  }
  return member.avatar
}

// Computed: Filter out members who are already nominated for any position in this election
const availableMembers = computed(() => {
  // Build set of already nominated user IDs
  const nominatedUserIds = new Set<string>()
  props.existingCandidates.forEach((c) => {
    const id = getUserId(c.userId)
    if (id) nominatedUserIds.add(id)
  })
  
  // Filter members who are NOT in the nominated list
  return props.members.filter((member) => {
    const userId = getMemberUserId(member)
    // If we can't get a user ID, include the member
    if (!userId) return true
    // Include if not already nominated
    return !nominatedUserIds.has(userId)
  })
})


// Computed: Selected member object
const selectedMember = computed(() => {
  if (!selectedMemberId.value) return null
  return props.members.find((m) => {
    const userId = getMemberUserId(m)
    return userId === selectedMemberId.value
  }) || null
})

// Computed: Can submit nomination
const canNominate = computed(() => {
  return (
    props.electionId &&
    selectedPositionId.value &&
    selectedMemberId.value
  )
})

// Methods
const handleNominate = () => {
  if (!canNominate.value || props.loading) return

  // The userId to send is the selectedMemberId itself (which is the user's _id)
  const userId = selectedMemberId.value

  emit('nominate', {
    electionId: props.electionId,
    positionId: selectedPositionId.value,
    userId: userId
  })
}

const close = () => {
  if (props.loading) return
  resetForm()
  emit('close')
}

const resetForm = () => {
  selectedPositionId.value = ''
  selectedMemberId.value = ''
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

