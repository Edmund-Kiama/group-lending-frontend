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
              <h2 class="text-xl font-bold text-primary">Create Invite</h2>
              <p class="text-sm text-secondary">Invite users to a group</p>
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

          <!-- Selected Group Preview -->
          <div 
            v-if="selectedGroup"
            class="p-3 bg-surface rounded-xl border border-secondary/20 flex items-center gap-3"
          >
            <Avatar
              v-if="selectedGroup.avatar"
              :avatar="selectedGroup.avatar"
              :alt="selectedGroup.name"
              :size="'md'"
              :shape="'square'"
              class="ring-2 ring-background"
            ></Avatar>
            <img
              v-else
              :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(selectedGroup.name)}&background=random`"
              :alt="selectedGroup.name"
              class="w-10 h-10 rounded-lg object-cover ring-2 ring-background"
            />
            <div class="flex-1">
              <p class="font-medium text-primary">{{ selectedGroup.name }}</p>
              <p v-if="selectedGroup.description" class="text-sm text-secondary line-clamp-1">
                {{ selectedGroup.description }}
              </p>
            </div>
          </div>

          <!-- User Selection -->
          <div v-if="form.groupId">
            <!-- Search Input -->
            <div class="relative mb-3">
              <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-secondary"></i>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search users by name..."
                class="w-full pl-10 pr-4 py-2.5 bg-background border border-secondary/30 rounded-xl text-primary placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
              />
            </div>

            <!-- User List Header -->
            <div class="flex items-center justify-between mb-2">
              <label class="block text-sm font-medium text-primary">
                Select Users <span class="text-red-500">*</span>
              </label>
              <span class="text-xs text-secondary">
                {{ filteredUsers.length }} user(s) available
              </span>
            </div>

            <!-- Users List -->
            <div 
              class="bg-background rounded-xl border border-secondary/30 overflow-hidden"
            >
              <!-- Loading State -->
              <div v-if="isLoadingUsers" class="p-4 text-center">
                <i class="pi pi-spin pi-spinner text-accent"></i>
                <p class="text-sm text-secondary mt-2">Loading users...</p>
              </div>

              <!-- User List -->
              <div v-else-if="filteredUsers.length > 0" class="max-h-60 overflow-y-auto">
                <label 
                  v-for="user in filteredUsers" 
                  :key="user._id"
                  class="flex items-center gap-3 p-3 hover:bg-primary/10 cursor-pointer transition-colors border-b border-secondary/10 last:border-b-0"
                  :class="{ 'bg-accent/10': isUserSelected(user._id) }"
                >
                  <input
                    type="checkbox"
                    :value="user._id"
                    v-model="selectedUserIds"
                    class="w-4 h-4 border-secondary/30 rounded text-accent focus:ring-accent/50"
                  />
                  <Avatar
                    v-if="user.avatar"
                    :avatar="user.avatar"
                    :alt="user.name"
                    :size="'sm'"
                  ></Avatar>
                  <img
                    v-else
                    :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`"
                    :alt="user.name"
                    class="w-8 h-8 rounded-full object-cover"
                  />
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-primary truncate">{{ user.name }}</p>
                    <p class="text-xs text-secondary truncate">{{ user.email }}</p>
                  </div>
                  <span 
                    v-if="user.status"
                    class="w-2 h-2 rounded-full shrink-0"
                    :class="{
                      'bg-green-500': user.status === 'online',
                      'bg-gray-500': user.status === 'offline',
                      'bg-yellow-500': user.status === 'away'
                    }"
                  ></span>
                </label>
              </div>

              <!-- Empty State -->
              <div v-else class="p-4 text-center">
                <i class="pi pi-users text-3xl text-secondary/50"></i>
                <p class="text-sm text-secondary mt-2">
                  {{ searchQuery ? 'No users found matching your search' : 'No users available to invite' }}
                </p>
              </div>
            </div>

            <!-- Selected Users Preview -->
            <div 
              v-if="selectedUsers.length > 0"
              class="mt-3 p-3 bg-surface rounded-xl border border-secondary/20"
            >
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium text-primary">
                  {{ selectedUsers.length }} user(s) selected
                </span>
                <button
                  type="button"
                  @click="clearSelection"
                  class="text-xs text-accent hover:underline"
                >
                  Clear all
                </button>
              </div>
              <div class="flex flex-wrap gap-2">
                <div 
                  v-for="user in selectedUsers.slice(0, 5)" 
                  :key="user._id"
                  class="flex items-center gap-2 px-2 py-1 bg-background rounded-lg border border-secondary/20"
                >
                  <Avatar
                    v-if="user.avatar"
                    :avatar="user.avatar"
                    :alt="user.name"
                    :size="'xs'"
                  ></Avatar>
                  <img
                    v-else
                    :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`"
                    :alt="user.name"
                    class="w-5 h-5 rounded-full object-cover"
                  />
                  <span class="text-xs text-primary truncate max-w-20">{{ user.name }}</span>
                  <button
                    type="button"
                    @click="toggleUser(user._id)"
                    class="text-secondary hover:text-red-500"
                  >
                    <i class="pi pi-times text-xs"></i>
                  </button>
                </div>
                <div 
                  v-if="selectedUsers.length > 5"
                  class="flex items-center px-2 py-1 bg-background rounded-lg border border-secondary/20"
                >
                  <span class="text-xs text-secondary">+{{ selectedUsers.length - 5 }} more</span>
                </div>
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
            :disabled="!isFormValid || loading || selectedUserIds.length === 0"
            class="px-5 py-2.5 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="loading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-send"></i>
              {{ selectedUserIds.length > 1 ? `Send ${selectedUserIds.length} Invites` : 'Send Invite' }}
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch, onMounted } from 'vue'
import type { Group, User } from '../../../../lib/typings/index.typings'
import { useQuery } from '@tanstack/vue-query'
import { http } from '../../../../lib/apis/http'
import type { UserListResponse } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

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
  (e: 'submit', data: CreateInviteData): void
}>()

interface CreateInviteData {
  groupId: string
  receiverIds: string[]
  message?: string
}

// Form state
const form = reactive({
  groupId: '',
  message: ''
})

// Selection state
const selectedUserIds = ref<string[]>([])
const searchQuery = ref('')

// Current group ID for API calls
const currentGroupId = ref<string>('')

// Computed
const selectedGroup = computed(() => {
  return props.groups.find((g: Group) => g._id === form.groupId)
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

// Watch for group selection changes
watch(() => form.groupId, (newGroupId) => {
  currentGroupId.value = newGroupId || ''
})

// Filter users based on search query
const filteredUsers = computed(() => {
  const users = nonMembers.value ?? []   // IMPORTANT

  if (!searchQuery.value.trim()) {
    return users
  }

  console.log("users", users)
  const query = searchQuery.value.toLowerCase().trim()

  return users.filter(user =>
    user.name.toLowerCase().includes(query) ||
    (user.email && user.email.toLowerCase().includes(query))
  )
})
console.log("filtered", filteredUsers.value)


// Get selected user objects
const selectedUsers = computed(() => {
  if (!nonMembers.value) return []
  return (nonMembers.value as User[]).filter(user => 
    selectedUserIds.value.indexOf(user._id) > -1
  )
})

const isFormValid = computed(() => {
  return form.groupId && selectedUserIds.value.length > 0
})

// Helper to check if a user is selected
const isUserSelected = (userId: string) => {
  return selectedUserIds.value.indexOf(userId) > -1
}

// Methods
const toggleUser = (userId: string) => {
  const index = selectedUserIds.value.indexOf(userId)
  if (index > -1) {
    selectedUserIds.value.splice(index, 1)
  } else {
    selectedUserIds.value.push(userId)
  }
}

const clearSelection = () => {
  selectedUserIds.value = []
  searchQuery.value = ''
}

const handleSubmit = () => {
  if (!isFormValid.value) return

  const data: CreateInviteData = {
    groupId: form.groupId,
    receiverIds: [...selectedUserIds.value]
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
  form.groupId = ''
  form.message = ''
  selectedUserIds.value = []
  searchQuery.value = ''
}

// Watch for modal open/close
watch(() => props.isOpen, (isOpen) => {
  if (!isOpen) {
    resetForm()
  }
})

// Reset search when group changes
watch(() => form.groupId, () => {
  searchQuery.value = ''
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

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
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

