<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
      @click.self="close"
    >
      <!-- Modal -->
      <div
        class="bg-popover w-full max-w-md rounded-xl shadow-xl overflow-hidden"
      >
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b border-secondary/20">
          <h2 class="text-lg font-semibold text-primary">New Chat</h2>
          <button
            @click="close"
            class="p-1.5 rounded-full hover:bg-secondary/20 transition-colors"
          >
            <i class="pi pi-times text-secondary"></i>
          </button>
        </div>

        <!-- Search Input -->
        <div class="p-4">
          <div class="relative">
            <i
              class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
            ></i>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search users..."
              class="w-full pl-10 pr-4 py-2.5 bg-background rounded-lg text-sm placeholder-secondary focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        <!-- User List -->
        <div class="max-h-80 overflow-y-auto">
          <!-- Loading State -->
          <div v-if="isLoading" class="flex items-center justify-center py-8">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
          </div>

          <!-- Empty State -->
          <div
            v-else-if="filteredUsers.length === 0"
            class="flex flex-col items-center justify-center py-8 px-4"
          >
            <i class="pi pi-users mb-2 text-secondary text-xl"></i>
            <p class="text-secondary text-center text-sm">
              {{ searchQuery ? 'No users found' : 'No users available' }}
            </p>
          </div>

          <!-- User List -->
          <ul v-else class="divide-y divide-secondary/10">
            <li
              v-for="user in filteredUsers"
              :key="user._id"
              @click="selectUser(user)"
              class="flex items-center gap-3 p-3 cursor-pointer hover:bg-accent/10 transition-colors"
            >
              <!-- Avatar -->
              <div class="w-10 h-10 rounded-full overflow-hidden shrink-0">
                <img
                  v-if="user.avatar"
                  :src="user.avatar"
                  :alt="user.name"
                  class="w-10 h-10 rounded-full object-cover"
                />
                <div
                  v-else
                  class="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-medium text-sm"
                >
                  {{ getInitials(user.name) }}
                </div>
              </div>

              <!-- User Info -->
              <div class="flex-1 min-w-0">
                <h3 class="font-medium text-primary truncate">{{ user.name }}</h3>
                <p v-if="user.email" class="text-xs text-secondary truncate">
                  {{ user.email }}
                </p>
              </div>

              <!-- Online Status Indicator -->
              <div
                v-if="user.status === 'online'"
                class="w-2.5 h-2.5 rounded-full bg-greenbutton"
              ></div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUsers } from '@/lib/apis/user/list-users.api'
import type { User } from '@/lib/typings/index.typings'
import { getInitials } from '@/helper'

interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'close': []
  'select-user': [user: User]
}>()

const searchQuery = ref('')

// Fetch users from API
const { data: users, isLoading } = useUsers()

const filteredUsers = computed(() => {
  let result = users.value || []

  // Apply search filter
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter((user) => {
      const nameMatch = user.name?.toLowerCase().includes(query) ?? false
      const emailMatch = user.email?.toLowerCase().includes(query) ?? false
      return nameMatch || emailMatch
    })
  }

  return result
})

const selectUser = (user: User) => {
  emit('select-user', user)
  close()
}

const close = () => {
  searchQuery.value = ''
  emit('close')
}
</script>

