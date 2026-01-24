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
              <i class="pi pi-calendar-plus text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Create Meeting</h2>
              <p class="text-sm text-secondary">Schedule a new group meeting</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Group Selection -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Group <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <select
                v-model="form.groupId"
                required
                class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors appearance-none cursor-pointer"
              >
                <option value="" disabled>Select a group</option>
                <option 
                  v-for="group in groups" 
                  :key="group._id" 
                  :value="group._id"
                  class="py-2"
                >
                  {{ group.name }}
                </option>
              </select>
              <i class="pi pi-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"></i>
            </div>
          </div>

          <!-- Location -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Location <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <i class="pi pi-map-marker absolute left-4 top-1/2 -translate-y-1/2 text-secondary"></i>
              <input
                v-model="form.location"
                type="text"
                required
                placeholder="Enter meeting location"
                class="w-full pl-12 pr-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
              />
            </div>
          </div>

          <!-- Date & Time -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-primary mb-2">
                Date <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model="form.date"
                  type="date"
                  required
                  :min="minDate"
                  class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
                />
                <i class="pi pi-calendar absolute right-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"></i>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-primary mb-2">
                Start Time <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model="form.timeFrom"
                  type="time"
                  required
                  class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
                />
                <i class="pi pi-clock absolute right-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"></i>
              </div>
            </div>
          </div>

          <!-- Duration -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Duration
            </label>
            <div class="flex gap-2">
              <button
                v-for="duration in durations"
                :key="duration.value"
                type="button"
                @click="form.duration = duration.value"
                class="flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                :class="form.duration === duration.value 
                  ? 'bg-accent text-primary shadow-sm' 
                  : 'bg-background text-secondary hover:text-primary hover:bg-background/80'"
              >
                {{ duration.label }}
              </button>
            </div>
          </div>

          <!-- Invite Type -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Invite Members
            </label>
            <div class="flex gap-2">
              <button
                type="button"
                @click="form.inviteAll = true"
                class="flex-1 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 border"
                :class="form.inviteAll 
                  ? 'bg-accent/10 border-accent text-accent' 
                  : 'bg-background border-secondary/30 text-secondary hover:border-accent/50'"
              >
                <i class="pi pi-users mr-1"></i>
                All Members
              </button>
              <button
                type="button"
                @click="form.inviteAll = false"
                class="flex-1 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 border"
                :class="!form.inviteAll 
                  ? 'bg-accent/10 border-accent text-accent' 
                  : 'bg-background border-secondary/30 text-secondary hover:border-accent/50'"
              >
                <i class="pi pi-user-plus mr-1"></i>
                Select Members
              </button>
            </div>

            <!-- Member Selection Loading -->
            <div 
              v-if="!form.inviteAll && form.groupId && isLoadingMembers"
              class="mt-3 p-4 bg-background rounded-xl border border-secondary/20 text-center"
            >
              <i class="pi pi-spin pi-spinner text-accent"></i>
              <span class="text-sm text-secondary ml-2">Loading members...</span>
            </div>

            <!-- Member Selection -->
            <div 
              v-else-if="!form.inviteAll && !form.groupId"
              class="mt-3 p-3 bg-background rounded-xl border border-secondary/20 text-center"
            >
              <span class="text-sm text-secondary">Please select a group first</span>
            </div>
            <div 
              v-else-if="!form.inviteAll && availableMembers.length > 0"
              class="mt-3 p-3 bg-background rounded-xl border border-secondary/20 max-h-40 overflow-y-auto"
            >
              <div class="space-y-2">
                <label 
                  v-for="member in availableMembers" 
                  :key="member._id"
                  class="flex items-center gap-3 p-2 rounded-lg hover:bg-primary/10 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    :value="member._id"
                    v-model="form.selectedMembers"
                    class="w-4 h-4 rounded border-secondary/30 text-accent focus:ring-accent/50"
                  />
                  <div 
                    v-if="member.avatar" 
                    class="w-8 h-8 rounded-full overflow-hidden"
                  >
                    <img 
                      :src="member.avatar" 
                      :alt="member.name"
                      class="w-full h-full object-cover"
                    />
                  </div>
                  <div 
                    v-else
                    class="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-sm font-medium"
                  >
                    {{ getInitials(member.name) }}
                  </div>
                  <span class="text-sm text-primary">{{ member.name }}</span>
                </label>
              </div>
            </div>
            <div 
              v-else-if="!form.inviteAll && availableMembers.length === 0 && !isLoadingMembers"
              class="mt-3 p-3 bg-background rounded-xl border border-secondary/20 text-center"
            >
              <span class="text-sm text-secondary">No members available</span>
            </div>
          </div>

          <!-- Description (Optional) -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Notes (Optional)
            </label>
            <textarea
              v-model="form.notes"
              rows="3"
              placeholder="Add any notes or agenda for the meeting..."
              class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-xl text-primary placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors resize-none"
            ></textarea>
          </div>
        </form>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            class="px-5 py-2.5 bg-background border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors"
          >
            Cancel
          </button>
          <button
            @click="handleSubmit"
            :disabled="!isFormValid || loading"
            class="px-5 py-2.5 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="loading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-check"></i>
              Create Meeting
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { fetchGroupUsers } from '../../../../lib/apis/group/get-group-users.api'
import type { Group, User, MeetingTime, GroupMemberWithUser } from '../../../../lib/typings/index.typings'
import { useAuthStore } from '../../../../stores/auth.store'
import { getInitials } from '@/helper'

interface Props {
  isOpen: boolean
  groups: Group[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: CreateMeetingData): void
}>()

interface CreateMeetingData {
  groupId: string
  location: string
  time: MeetingTime
  invited?: string[]
  notes?: string
}

// Auth store for current user
const authStore = useAuthStore()
const currentUser = authStore.getUser()
const currentUserId = currentUser._id

// Form state
const form = reactive({
  groupId: '',
  location: '',
  date: '',
  timeFrom: '',
  duration: 60,
  inviteAll: true,
  selectedMembers: [] as string[],
  notes: ''
})

// Group members state
const groupMembers = ref<GroupMemberWithUser[]>([])
const isLoadingMembers = ref(false)

// Watch for group selection changes
watch(() => form.groupId, async (newGroupId) => {
  if (newGroupId) {
    await loadGroupMembers(newGroupId)
  } else {
    groupMembers.value = []
  }
})

// Load group members when group is selected
const loadGroupMembers = async (groupId: string) => {
  isLoadingMembers.value = true
  try {
    const response = await fetchGroupUsers(groupId)
    // Transform User[] to GroupMemberWithUser[] since API returns flat User objects
    groupMembers.value = (response as any[]).map((user, index) => ({
      _id: `temp-${index}`,
      user: user,
      role: 'member',
      joinedAt: new Date().toISOString()
    })) || []
  } catch (error) {
    console.error('Failed to fetch group members:', error)
    groupMembers.value = []
  } finally {
    isLoadingMembers.value = false
  }
}

// Computed
const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const durations = [
  { value: 30, label: '30 min' },
  { value: 60, label: '1 hour' },
  { value: 90, label: '1.5 hours' },
  { value: 120, label: '2 hours' },
  { value: 180, label: '3 hours' }
]

const availableMembers = computed(() => {
  // Filter out current user from members
  return groupMembers.value
    .filter((member: GroupMemberWithUser) => {
      const userId = typeof member.user === 'object' ? member.user._id : member.user
      return userId !== currentUserId
    })
    .map((member: GroupMemberWithUser) => {
      const user = typeof member.user === 'object' ? member.user : member.user
      return {
        _id: user._id,
        name: user.name,
        avatar: user.avatar 
      } as User
    })
})

const isFormValid = computed(() => {
  return form.groupId && 
         form.location.trim() && 
         form.date && 
         form.timeFrom
})

// Methods
const calculateTimeTo = (): Date => {
  const fromDate = new Date(`${form.date}T${form.timeFrom}`)
  const toDate = new Date(fromDate.getTime() + form.duration * 60000)
  return toDate
}

const handleSubmit = () => {
  if (!isFormValid.value) return

  const timeFrom = new Date(`${form.date}T${form.timeFrom}`)
  const timeTo = calculateTimeTo()

  const data: CreateMeetingData = {
    groupId: form.groupId,
    location: form.location.trim(),
    time: {
      from: timeFrom.toISOString(),
      to: timeTo.toISOString()
    },
    notes: form.notes.trim()
  }

  if (!form.inviteAll && form.selectedMembers.length > 0) {
    data.invited = form.selectedMembers
  }

  emit('submit', data)
}

const close = () => {
  resetForm()
  emit('close')
}

const resetForm = () => {
  form.groupId = ''
  form.location = ''
  form.date = ''
  form.timeFrom = ''
  form.duration = 60
  form.inviteAll = true
  form.selectedMembers = []
  form.notes = ''
  groupMembers.value = []
}

// Watch for modal open/close
watch(() => props.isOpen, (isOpen) => {
  if (!isOpen) {
    resetForm()
  }
})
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

