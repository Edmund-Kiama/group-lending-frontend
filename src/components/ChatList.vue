<template>
  <div class="flex flex-col h-full bg-bacground">
    <!-- Header -->
    <div
      class="flex items-center justify-between p-4"
    >
      <div class="flex items-center gap-3">
        <img
          :src="currentUser.avatar"
          :alt="currentUser.name"
          class="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h2 class="font-semibold text-primary">{{ currentUser.name }}</h2>
          <p class="text-xs text-greenbutton flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-greenbutton"></span>
            {{ currentUser.status }}
          </p>
        </div>
      </div>
      <div class="relative inline-block items-center gap-4 text-primary">
        <i
          class="pi pi-align-justify cursor-pointer text-primary/50 hover:text-primary duration-300 transition-colors"
          @click="toggleShowOptions"
        ></i>

        <div
          v-if="isShowOptions"
          class="absolute bg-popover right-0 top-6 z-50 w-40 py-2 rounded-lg shadow-lg flex flex-col"
        >
        <div
      v-for="(item, index) in menuItems"
      :key="index"
      class="flex items-center justify-start gap-3 px-4 py-2 hover:bg-primary/10 cursor-pointer transition-colors"
      @click="item.action"
    >
      <i :class="['pi', item.icon, 'transition-colors', 'duration-300']"></i>
      <span class="text-sm" :class="item.textColor">{{ item.label }}</span>
    </div>
        </div>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="py-3 ">
      <div class="relative text-primary">
          <i
          class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-400"
          @click="toggleShowOptions"
          style="color: #708090"
        ></i>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search or start new chat"
          class="w-full pl-10 pr-4 py-2 bg-popover rounded-lg text-sm placeholder-secondary focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>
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
            <img :src="chat.avatar" :alt="chat.name" class="w-12 h-12 rounded-full object-cover" />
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
                  {{ chat.lastMessage.senderDetails?.name || 'Unknown' }}:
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
import { ref, computed, onMounted } from 'vue'
import type { Chat, CurrentUser } from '../lib/typings/index.typings'
import { currentUser as currentUserData, mockAPI } from '../lib/mockData'

interface Props {
  selectedChat?: Chat | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'select-chat': [chat: Chat]
}>()

const currentUser = ref<CurrentUser>(currentUserData)
const chats = ref<Chat[]>([])
const searchQuery = ref('')
const isLoading = ref(true)
const isDark = ref(false)
const isShowOptions = ref(false)

const filteredChats = computed(() => {
  if (!searchQuery.value.trim())  return chats.value
  const query = searchQuery.value.toLowerCase()
  return chats.value.filter(
    (chat) =>
      chat.name.toLowerCase().includes(query) ||
      chat.lastMessageContent?.toLowerCase().includes(query),
  )
})

const loadChats = async () => {
  try {
    isLoading.value = true
    chats.value = await mockAPI.getChats()
  } catch (error) {
    console.error('Failed to load chats:', error)
  } finally {
    isLoading.value = false
  }
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

const toggleShowOptions = (e: Event) => {
  e.stopPropagation()
  isShowOptions.value = !isShowOptions.value
}

const closeMenu = () => {
  isShowOptions.value = false
}

const menuItems = [
{
    label: 'Profile',
    icon: 'pi-user',
    action: () => console.log('Profile clicked'),
    textColor: ''
  },
  {
    label: isDark.value ? 'Light Mode' : 'Dark Mode',
    icon: isDark.value ? 'pi-sun' : 'pi-moon',
    action: toggleTheme,
    textColor: 'text-primary'
  },
  {
    label: 'Settings',
    icon: 'pi-cog',
    action: () => console.log('Settings clicked'),
    textColor: ''
  },
  {
    label: 'Log Out',
    icon: 'pi-sign-out',
    action: () => console.log('Log Out clicked'),
    textColor: ''
  }
]

onMounted(() => {
  window.addEventListener('click', closeMenu)

  // Check for saved theme preference or system preference
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
  } else {
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  
  // Apply theme
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }

  loadChats()
})
</script>

