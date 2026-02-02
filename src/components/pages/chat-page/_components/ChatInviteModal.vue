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
              <i class="pi pi-user-plus text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Invite Members</h2>
              <p class="text-sm text-secondary">Invite users to {{ groupName }}</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-surface hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Group Preview -->
          <div 
            v-if="groupAvatar || groupName"
            class="p-3 bg-surface rounded-xl border border-secondary/20 flex items-center gap-3"
          >
            <Avatar 
              v-if="groupAvatar"
              :avatar="groupAvatar"
              :alt="'avatar'"
              :size="'md'"
            ></Avatar>
            <img
              v-else
              :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(groupName)}&background=random`"
              :alt="groupName"
              class="w-10 h-10 rounded-lg object-cover"
            />
            <div>
              <p class="font-medium text-primary">{{ groupName }}</p>
              <p class="text-sm text-secondary">Group</p>
            </div>
          </div>

          <!-- User Selection -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Select Users <span class="text-red-500">*</span>
            </label>
            
            <!-- Loading State -->
            <div v-if="isLoadingUsers" class="p-4 text-center">
              <i class="pi pi-spin pi-spinner text-accent text-lg"></i>
              <p class="text-sm text-secondary mt-2">Loading users...</p>
            </div>

            <!-- User List -->
            <div v-else-if="nonMembers.length > 0" class="p-3 bg-surface rounded-xl border border-secondary/30 max-h-48 overflow-y-auto">
              <div class="space-y-2">
                <label
                  v-for="user in nonMembers" 
                  :key="user._id"
                  class="flex items-center gap-3 p-2 rounded-lg hover:bg-primary/10 cursor-pointer transition-colors"
                  :class="{ 'bg-accent/10': form.selectedUsers.includes(user._id) }"
                >
                  <input
                    type="checkbox"
                    :value="user._id"
                    v-model="form.selectedUsers"
                    class="w-4 h-4 rounded border-secondary/30 text-accent focus:ring-accent/50"
                  />
                  <div class="w-8 h-8 rounded-full overflow-hidden">
                    <Avatar
                      v-if="user.avatar"
                      :avatar="user.avatar"
                      :alt="'avatar'"
                      :size="'sm'"
                    ></Avatar>
                    <img
                      v-else
                      :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`"
                      :alt="user.name"
                      class="w-8 h-8 rounded-full"
                    />
                  </div>
                  <div class="flex-1">
                    <p class="text-sm text-primary">{{ user.name }}</p>
                    <p class="text-xs text-secondary">{{ user.email }}</p>
                  </div>
                  <span 
                    v-if="user.status"
                    class="w-2 h-2 rounded-full"
                    :class="{
                      'bg-green-500': user.status === 'online',
                      'bg-gray-500': user.status === 'offline',
                      'bg-yellow-500': user.status === 'away'
                    }"
                  ></span>
                </label>
              </div>
            </div>
            <p v-if="nonMembers.length === 0" class="text-sm text-secondary mt-2">
              No users available to invite
            </p>
            <p v-else class="text-xs text-secondary mt-1">
              {{ form.selectedUsers.length }} user(s) selected
            </p>
          </div>

          <!-- Selected Users Preview -->
          <div 
            v-if="selectedUsers.length > 0"
            class="p-3 bg-accent/5 rounded-xl border border-accent/20"
          >
            <p class="text-xs font-medium text-accent mb-2">Selected Users:</p>
            <div class="flex flex-wrap gap-2">
              <div 
                v-for="user in selectedUsers"
                :key="user._id"
                class="flex items-center gap-2 px-2 py-1 bg-surface rounded-full text-xs"
              >
                <div class="w-5 h-5 rounded-full overflow-hidden">
                  <Avatar
                    v-if="user.avatar"
                    :avatar="user.avatar"
                    :alt="'avatar'"
                    :size="'xs'"
                  ></Avatar>
                  <img
                    v-else
                    :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`"
                    :alt="user.name"
                    class="w-5 h-5 rounded-full"
                  />
                </div>
                <span class="text-primary">{{ user.name }}</span>
              </div>
            </div>
          </div>

          <!-- Message (Optional) -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Personal Message (Optional)
            </label>
            <textarea
              v-model="form.message"
              rows="3"
              placeholder="Add a personal message to the invite..."
              class="w-full px-4 py-3 bg-surface border border-secondary/30 rounded-xl text-primary placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors resize-none"
            ></textarea>
          </div>
        </form>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            class="px-5 py-2.5 bg-surface border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors"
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
              <i class="pi pi-send"></i>
              Send {{ form.selectedUsers.length > 1 ? 'Invites' : 'Invite' }}
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import type { User } from '../../../../lib/typings/index.typings'
import { useQuery } from '@tanstack/vue-query'
import { http } from '../../../../lib/apis/http'
import type { UserListResponse } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  groupId: string
  groupName: string
  groupAvatar?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: CreateInviteData): void
}>()

interface CreateInviteData {
  groupId: string
  receiverIds: string[]
  message?: string
}

// Form state
const form = reactive({
  selectedUsers: [] as string[],
  message: ''
})

// Current group ID for API calls
const currentGroupId = ref<string>('')

// Watch for group ID changes
watch(() => props.groupId, (newGroupId) => {
  currentGroupId.value = newGroupId || ''
})

// Fetch non-group members when group is selected
const { data: nonMembers, isLoading: isLoadingUsers } = useQuery({
  queryKey: computed(() => ['groups', currentGroupId.value, 'non-members']),
  queryFn: async () => {
    if (!currentGroupId.value) return []
    const { data } = await http.get<UserListResponse>(`/group/${currentGroupId.value}/non-members`)
    return data.data
  },
  enabled: computed(() => !!currentGroupId.value),
})

// Computed
const selectedUsers = computed(() => {
  return (nonMembers.value ?? []).filter(u => form.selectedUsers.includes(u._id))
})

const isFormValid = computed(() => {
  return props.groupId && form.selectedUsers.length > 0
})

// Methods
const handleSubmit = () => {
  if (!isFormValid.value) return

  const data: CreateInviteData = {
    groupId: props.groupId,
    receiverIds: form.selectedUsers
  }

  if (form.message.trim()) {
    data.message = form.message.trim()
  }

  emit('submit', data)
}

const close = () => {
  resetForm()
  emit('close')
}

const resetForm = () => {
  form.selectedUsers = []
  form.message = ''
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

