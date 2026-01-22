<template>
  <div
    class="h-screen bg-background flex items-center justify-center p-0 md:p-4"
  >
    <!-- Main Container -->
    <div
      class="w-full h-full  rounded-none md:rounded-xl overflow-hidden flex flex-col"
    >
      <!-- Header with Theme Toggle -->
      <div class="flex items-center justify-between px-4 pb-3 border-b border-secondary/20 bg-surface">
        <div class="flex items-center gap-3">
          <h1 class="text-xl font-bold text-primary">Group Lending</h1>
        </div>
      </div>

      <!-- Chat Content Area -->
      <div class="flex-1 flex overflow-hidden">
        <!-- Chat List Sidebar -->
        <div
          class="w-full md:w-100 shrink-0 border-r border-secondary/20 h-full"
          :class="{ 'hidden md:flex': selectedChat }"
        >
          <ChatList :selected-chat="selectedChat" @select-chat="handleSelectChat" />
        </div>

        <!-- Chat Window -->
        <div class="flex-1 h-full" :class="{ 'hidden md:flex': !selectedChat }">
          <ChatWindow :chat="selectedChat" />
        </div>

        <!-- Mobile Back Button -->
        <button
          v-if="selectedChat"
          @click="selectedChat = null"
          class="fixed top-4 left-4 z-50 md:hidden p-2 bg-accent text-white rounded-full shadow-accent"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Chat } from '../../../lib/typings/index.typings'
import ChatList from './_components/ChatList.vue'
import ChatWindow from './_components/ChatWindow.vue'
import { useThemeStore } from '@/stores/theme.store'

const themeStore = useThemeStore()

const selectedChat = ref<Chat | null>(null)
const isMembersSidebarOpen = ref(false)

const handleSelectChat = (chat: Chat) => {
  selectedChat.value = chat
  isMembersSidebarOpen.value = false
}
</script>


