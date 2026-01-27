<template>
  <div class="flex flex-col h-full bg-bacground">
    <!-- Create Chat Modal -->
    <CreateChatModal
      :is-open="isCreateChatModalOpen"
      @close="isCreateChatModalOpen = false"
      @select-user="handleUserSelected"
    />

    <!-- Create Group Modal -->
    <CreateGroupModal
      ref="createGroupModalRef"
      :is-open="isCreateGroupModalOpen"
      @close="closeCreateGroupModal"
      @created="handleCreateGroup"
    />
    <!-- Header -->
    <div
      class="flex items-center justify-between p-4"
    >
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full overflow-hidden">
          <img
            v-if="currentUser.avatar"
            :src="currentUser.avatar"
            :alt="currentUser.name"
            class="w-10 h-10 rounded-full object-cover"
          />
          <div
            v-else
            class="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-medium text-sm"
          >
            {{ getInitials(currentUser.name) }}
          </div>
        </div>
        <div>
          <h2 class="font-semibold text-primary">{{ currentUser.name }}</h2>
          <p class="text-xs text-greenbutton flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-greenbutton"></span>
            {{ currentUser.status }}
          </p>
        </div>
      </div>
      <div class="relative inline-block items-center gap-4 text-primary">
        <button  @click="toggleShowOptions" class=" text-secondary hover:text-accent/50 transition-colors duration-200 cursor-pointer">
          <i
          class="pi pi-align-justify  "
         
        ></i>
        </button>

        <div
          v-if="isShowOptions"
          class="absolute bg-popover right-0 top-6 z-50 w-40 py-2 rounded-lg shadow-lg flex flex-col"
        >
        <div
      v-for="(item, index) in menuItems"
      :key="index"
      class="flex items-center text-sm justify-start gap-3 px-4 py-2 hover:bg-primary/10 cursor-pointer transition-colors duration250"
      @click="item.action"
    >
      <i :class="['pi', item.icon,item.textColor, 'transition-colors', 'duration-300']"></i>

      <span class="text-xs" :class="item.textColor">{{ item.label }}</span>
    </div>

        </div>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="py-3 px-2">
      <div class="relative text-primary">
          <i
          class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-400"
          style="color: #708090"
        ></i>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search or start new chat"
          class="w-full pl-10 pr-10 py-2 bg-popover rounded-full text-sm placeholder-secondary focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          @click="openCreateChatModal"
          class="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full"
          aria-label="Create new chat"
        >
          <i class="pi pi-plus text-secondary hover:text-accent transition-colors duration250 "></i>
        </button>
      </div>
    </div>

    <!-- Filter Tabs -->
    <div class="px-4 pb-3 flex gap-2 border-b border-secondary/10">
      <button
        v-for="filter in filters"
        :key="filter.value"
        @click="activeFilter = filter.value"
        :class="[
          'px-3 py-1.5 text-xs font-medium rounded-full transition-colors border',
          activeFilter === filter.value
            ? 'border-accent text-accent'
            : 'border-muted text-secondary hover:bg-accent hover:text-white',
        ]"
      >
        {{ filter.label }}
      </button>
    </div>

    <!-- Chat List -->
    <div class="flex-1 overflow-y-auto">

      <div v-if="isLoading" class="flex items-center justify-center py-8">
        <div class="animate-spin rounded-full h-8 w-8"></div>
      </div>

      <div
        v-else-if="filteredChats.length === 0"
        class="flex flex-col items-center justify-center py-12 px-4"
      >
      <i 
  class="pi pi-comment mb-4 text-secondary" 
></i>
        <p class="text-secondary text-center">No chats found</p>
      </div>

      <ul v-else class="">
        <li
          v-for="chat in filteredChats"
          :key="chat._id"
          @click="$emit('select-chat', chat)"
          :class="[
            'flex items-center gap-3 p-3 cursor-pointer transition-colors',
            selectedChat?._id === chat._id
              ? 'bg-accent/20'
              : 'hover:bg-accent/10',
          ]"
        >
          <!-- Avatar -->
          <div class="relative shrink-0">
            <div
              v-if="chat.avatar"
              class="w-12 h-12 rounded-full overflow-hidden"
            >
              <img :src="chat.avatar" :alt="chat.name" class="w-12 h-12 rounded-full object-cover" />
            </div>
            <!-- Direct chats - different random colors for each user -->
            <div
              v-else-if="chat.type === 'direct'"
              class="w-12 h-12 rounded-full overflow-hidden"
            >
              <img
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(chat.name)}&background=random`"
                :alt="chat.name"
                class="w-12 h-12 rounded-full"
              />
            </div>
            <!-- Group chats - accent color as per design -->
            <div
              v-else
              class="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-medium text-sm"
            >
              {{ getInitials(chat.name) }}
            </div>
            <span
              v-if="chat.type === 'group'"
              class="absolute -bottom-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center"
            >
             <i class="pi pi-users text-white text-[12px]"></i>
            </span>
          </div>

          <!-- Chat Info -->
          <div class="flex-1 min-w-0 text-primary">
            <div class="flex items-center justify-between mb-1">
              <h3 class="font-medium truncate">
                {{ chat.name }}
              </h3>
              <span
                :class="[
                  'text-xs',
                  chat.unreadCount && chat.unreadCount > 0
                    ? 'text-accent/60 font-medium'
                    : '',
                ]"
              >
                {{ chat.lastMessageTime }}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <p class="text-primary/50  text-xs font-light truncate flex-1">
                <span v-if="chat.lastMessage" class="font-medium">
                  {{ chat.lastMessage.sender_name || 'Unknown' }}:
                </span>
                {{ chat.lastMessageContent || 'No messages yet' }}
              </p>
              <span
                v-if="chat.unreadCount && chat.unreadCount > 0"
                class="min-w-4 h-4 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center"
              >
                {{ chat.unreadCount > 99 ? '99+' : chat.unreadCount }}
              </span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'
import type { UIChat, CurrentUser, User } from '../../../../lib/typings/index.typings'
import { currentUser as currentUserData } from '../../../../lib/mockData'
import { useChats } from '../../../../lib/apis/chat/list-chats.api'
import CreateChatModal from './CreateChatModal.vue'
import CreateGroupModal from '@/components/pages/profile-page/_components/CreateGroupModal.vue'
import { useCreateGroupMutation } from '@/lib/apis/group/create-group.api'

interface Props {
  selectedChat?: UIChat | null
}

const props = defineProps<Props>()
const router = useRouter()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const currentUser = authStore.getUser()

const emit = defineEmits<{
  'select-chat': [chat: UIChat]
  'create-chat': []
  'create-chat-with-user': [user: User]
}>()

// const currentUser = ref<CurrentUser>(currentUserData)
const searchQuery = ref('')
const isShowOptions = ref(false)
const activeFilter = ref<'all' | 'group' | 'direct'>('all')
const isCreateChatModalOpen = ref(false)

// Create Group modal state
const isCreateGroupModalOpen = ref(false)
const createGroupModalRef = ref<InstanceType<typeof CreateGroupModal> | null>(null)

const filters = [
  { label: 'All', value: 'all' as const },
  { label: 'Group', value: 'group' as const },
  { label: 'Direct', value: 'direct' as const },
]

// Use Vue Query for fetching chats
const { data: chatsData, isLoading, error, refetch } = useChats()

// Create group mutation
const { mutate: mutateCreateGroup } = useCreateGroupMutation({
  onSuccess: (data) => {
    // Reset loading state
    if (createGroupModalRef.value) {
      createGroupModalRef.value.loadingState = false
    }
    // Close modal
    isCreateGroupModalOpen.value = false
    // Refetch chats to include the new group
    refetch()
  },
  onError: (error: any) => {
    // Reset loading state
    if (createGroupModalRef.value) {
      createGroupModalRef.value.loadingState = false
    }
    const errorMessage = error.response?.data?.message || 'Failed to create group'
    // Show error toast in modal
    createGroupModalRef.value?.showToastMessage(errorMessage, 'error')
  }
})

const chats = computed<UIChat[]>(() => {
  return chatsData.value || []
})

const filteredChats = computed(() => {
  let result = chats.value

  // Apply filter
  if (activeFilter.value !== 'all') {
    result = result.filter((chat) => chat.type === activeFilter.value)
  }

  // Apply search
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(
      (chat) =>
        chat.name?.toLowerCase().includes(query) ||
        chat.lastMessageContent?.toLowerCase().includes(query),
    )
  }

  return result
})


const toggleShowOptions = (e: Event) => {
  e.stopPropagation()
  isShowOptions.value = !isShowOptions.value
}

const closeMenu = () => {
  isShowOptions.value = false
}

const openCreateChatModal = () => {
  isCreateChatModalOpen.value = true
}

const closeCreateGroupModal = () => {
  isCreateGroupModalOpen.value = false
}

const handleCreateGroup = (data: { name: string; description: string }) => {
  // Set loading state in modal
  if (createGroupModalRef.value) {
    createGroupModalRef.value.loadingState = true
  }
  
  mutateCreateGroup(data)
}

const handleUserSelected = (user: User) => {
  emit('create-chat-with-user', user)
}

function logout() {
  authStore.logout()
  router.push('/login')
}

const menuItems = computed(() => [
  {
    label: 'Create Group',
    icon: 'pi-users',
    action: () => {
      isShowOptions.value = false
      isCreateGroupModalOpen.value = true
    },
    textColor: '',
  },
  {
    label: 'Profile',
    icon: 'pi-user',
    action: () => router.push('/profile'),
    textColor: '',
  },
  {
    label: themeStore.isDark ? 'Light Mode' : 'Dark Mode',
    icon: themeStore.isDark ? 'pi-sun' : 'pi-moon',
    action: themeStore.toggleTheme,
    textColor: 'text-primary',
  },
  {
    label: 'Settings',
    icon: 'pi-cog',
    action: () => router.push('/settings'),
    textColor: '',
  },
  {
    label: 'Log Out',
    icon: 'pi-sign-out',
    action: logout,
    textColor: themeStore.isDark ? 'text-destructive' : 'text-destructive',
  },
])

onMounted(() => {
  window.addEventListener('click', closeMenu)
})

// Helper function to get initials from a name
const getInitials = (name: string): string => {
  if (!name) return '??'
  const parts = name.trim().split(' ')
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}
</script>

