<template>
  <div class="flex flex-col h-full bg-surface dark:bg-primary-900">
    <!-- Header -->
    <div
      class="flex items-center justify-between p-4 border-b border-secondary-200 dark:border-primary-700"
    >
      <div class="flex items-center gap-3">
        <img
          :src="currentUser.avatar"
          :alt="currentUser.name"
          class="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h2 class="font-semibold text-primary dark:text-white">{{ currentUser.name }}</h2>
          <p class="text-xs text-muted flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-success-500"></span>
            {{ currentUser.status }}
          </p>
        </div>
      </div>
      <div class="relative inline-block items-center gap-4">
        <i
          class="pi pi-align-justify cursor-pointer"
          @click="toggleShowOptions"
          style="color: #708090"
        ></i>

        <div
          v-if="isShowOptions"
          class="absolute right-0 top-6 z-50 w-40 py-2 bg-surface dark:bg-primary-800 rounded-lg shadow-xl border border-secondary-100 dark:border-primary-700 flex flex-col"
        >
          <div
            class="flex items-center justify-start gap-3 px-4 py-2 hover:bg-secondary-50 dark:hover:bg-primary-700 cursor-pointer transition-colors"
            @click="toggleTheme"
          >
            <i :class="['pi', isDark ? 'pi-sun' : 'pi-moon']" style="color: #708090"></i>
            <span class="text-sm text-secondary dark:text-secondary-light">
              {{ isDark ? 'Light Mode' : 'Dark Mode' }}
            </span>
          </div>

          <div
            class="flex items-center justify-start gap-3 px-4 py-2 hover:bg-secondary-50 dark:hover:bg-primary-700 cursor-pointer transition-colors"
          >
            <i class="pi pi-cog" style="color: #708090"></i>
            <span class="text-sm text-secondary dark:text-secondary-light">Settings</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="p-3 border-b border-secondary-200 dark:border-primary-700">
      <div class="relative">
        <svg
          class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search or start new chat"
          class="w-full pl-10 pr-4 py-2 bg-secondary-50 dark:bg-primary-800 border-none rounded-lg text-sm placeholder-muted dark:placeholder-muted-400 text-primary dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>
    </div>

    <!-- Chat List -->
    <div class="flex-1 overflow-y-auto">
      <div v-if="isLoading" class="flex items-center justify-center py-8">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>

      <div
        v-else-if="filteredChats.length === 0"
        class="flex flex-col items-center justify-center py-12 px-4"
      >
        <svg
          class="w-16 h-16 text-muted-200 dark:text-muted-600 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <p class="text-muted dark:text-muted-400 text-center">No chats found</p>
      </div>

      <ul v-else class="divide-y divide-secondary-100 dark:divide-primary-800">
        <li
          v-for="chat in filteredChats"
          :key="chat._id"
          @click="$emit('select-chat', chat)"
          :class="[
            'flex items-center gap-3 p-3 cursor-pointer transition-colors',
            selectedChat?._id === chat._id
              ? 'bg-accent-50 dark:bg-accent-900/20'
              : 'hover:bg-secondary-50 dark:hover:bg-primary-800/50',
          ]"
        >
          <!-- Avatar -->
          <div class="relative flex-shrink-0">
            <img :src="chat.avatar" :alt="chat.name" class="w-12 h-12 rounded-full object-cover" />
            <span
              v-if="chat.type === 'group'"
              class="absolute -bottom-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center"
            >
              <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path
                  d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
                />
              </svg>
            </span>
          </div>

          <!-- Chat Info -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <h3 class="font-medium text-primary dark:text-white truncate">
                {{ chat.name }}
              </h3>
              <span
                :class="[
                  'text-xs',
                  chat.unreadCount && chat.unreadCount > 0
                    ? 'text-accent-600 dark:text-accent-400 font-medium'
                    : 'text-muted-400 dark:text-muted-500',
                ]"
              >
                {{ chat.lastMessageTime }}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <p class="text-sm text-muted dark:text-muted-400 truncate flex-1">
                <span v-if="chat.lastMessage" class="font-medium">
                  {{ chat.lastMessage.senderDetails?.name || 'Unknown' }}:
                </span>
                {{ chat.lastMessageContent || 'No messages yet' }}
              </p>
              <span
                v-if="chat.unreadCount && chat.unreadCount > 0"
                class="ml-2 min-w-[20px] h-5 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center px-1.5"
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
const menuContainer = ref(null)

const filteredChats = computed(() => {
  if (!searchQuery.value.trim()) return chats.value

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
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

const toggleShowOptions = (e) => {
  e.stopPropagation()
  isShowOptions.value = !isShowOptions.value
  console.log(isShowOptions)
}
const closeMenu = () => {
  isShowOptions.value = false
}

onMounted(() => {})

onMounted(() => {
  window.addEventListener('click', closeMenu)

  // Check for saved theme preference
  const savedTheme = localStorage.getItem('theme')
  isDark.value =
    savedTheme === 'dark' ||
    (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', isDark.value)

  loadChats()
})
</script>
