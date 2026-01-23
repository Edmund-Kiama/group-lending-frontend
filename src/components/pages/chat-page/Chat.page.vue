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
            <h2 class="text-xl font-bold text-primary">Group Lending</h2>
          </div>
        </div>
      </div>

      <!-- Chat Content Area -->
      <div class="flex-1 flex overflow-hidden">
        <!-- Chat List Sidebar -->
        <div
          class="w-full md:w-100 shrink-0 border-r border-secondary/20 h-full"
        >
          <ChatList :selected-chat="selectedChat" @select-chat="handleSelectChat" @create-chat-with-user="handleUserSelected" />
        </div>

        <!-- Chat Window -->
        <div class="flex-1 h-full" :class="{ 'hidden md:flex': !selectedChat }">
          <ChatWindow :chat="selectedChat" @add-user="handleAddUser" @chat-deleted="handleChatDeleted" @members-added="handleMembersAdded" />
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
import { ref, computed } from 'vue'
import type { UIChat, User } from '../../../lib/typings/index.typings'
import ChatList from './_components/ChatList.vue'
import ChatWindow from './_components/ChatWindow.vue'
import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'
import { getInitials } from '@/helper'
import { useCreateChatMutation } from '@/lib/apis/chat/create-chat.api'
import { useDirectChat } from '@/lib/apis/chat/get-or-create-direct-chat.api'
import { fetchChatById } from '@/lib/apis/chat/get-chat-by-id.api'

const themeStore = useThemeStore()
const authStore = useAuthStore()
const createChatMutation = useCreateChatMutation()

const selectedChat = ref<UIChat | null>(null)
const isMembersSidebarOpen = ref(false)

// Get current user from auth store
const currentUser = computed(() => ({
  name: authStore.user?.name || 'User',
  avatar: authStore.user?.avatar || null,
}))

const handleSelectChat = (chat: UIChat) => {
  selectedChat.value = chat
  isMembersSidebarOpen.value = false
}

const handleUserSelected = async (user: User) => {
  try {
    // Create a direct chat with the selected user
    const result = await createChatMutation.mutateAsync({
      type: 'direct',
      participantIds: [user._id],
    })

    if (result.data) {
      // Select the newly created chat
      const newChat: UIChat = {
        _id: result.data._id,
        name: user.name,
        avatar: user.avatar || '',
        type: 'direct',
      }
      selectedChat.value = newChat
    }
  } catch (error) {
    console.error('Failed to create chat:', error)
  }
}

const handleAddUser = () => {
  // TODO: Implement add user modal or navigation
  console.log('Add user to chat:', selectedChat.value?._id)
}

const handleChatDeleted = () => {
  // Clear selected chat after deletion
  selectedChat.value = null
}

const handleMembersAdded = async () => {
  // Refetch the current chat to get updated member count
  if (selectedChat.value?._id) {
    try {
      const updatedChat = await fetchChatById(selectedChat.value._id)
      if (updatedChat) {
        selectedChat.value = updatedChat
      }
    } catch (error) {
      console.error('Failed to refresh chat:', error)
    }
  }
}
</script>


