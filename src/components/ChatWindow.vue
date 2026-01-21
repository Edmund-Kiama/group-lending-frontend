<template>
  <div class="flex flex-col h-full bg-secondary-100 dark:bg-primary-800">
    <!-- No Chat Selected State -->
    <div
      v-if="!chat"
      class="flex-1 flex flex-col items-center justify-center bg-secondary-50 dark:bg-primary-900"
    >
      <div class="text-center p-8">
        <div
          class="w-32 h-32 mx-auto mb-6 bg-accent-100 dark:bg-accent-900/30 rounded-full flex items-center justify-center"
        >
          <svg
            class="w-16 h-16 text-accent dark:text-accent-400"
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
        </div>
        <h2 class="text-2xl font-light text-secondary dark:text-secondary-light mb-2">WhatsApp Web</h2>
        <p class="text-muted dark:text-muted-400 max-w-md">
          Select a conversation from the sidebar to start chatting with your groups.
        </p>
      </div>
    </div>

    <!-- Chat Content -->
    <template v-else>
      <!-- Header -->
      <div
        class="flex items-center justify-between px-4 py-3 bg-surface dark:bg-primary-900 border-b border-secondary-200 dark:border-primary-700"
      >
        <div class="flex items-center gap-3">
          <img :src="chat.avatar" :alt="chat.name" class="w-10 h-10 rounded-full object-cover" />
          <div>
            <h3 class="font-medium text-primary dark:text-white">{{ chat.name }}</h3>
            <p class="text-xs text-muted dark:text-muted-400">
              {{ chat.members?.length || 0 }} members
            </p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button
            @click="toggleMembersSidebar"
            class="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-primary-800 transition-colors"
            aria-label="Toggle members"
          >
            <svg
              class="w-5 h-5 text-secondary-600 dark:text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </button>
          <button
            class="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-primary-800 transition-colors"
            aria-label="More options"
          >
            <svg
              class="w-5 h-5 text-secondary-600 dark:text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Messages Area -->
      <div
        ref="messagesContainer"
        class="flex-1 overflow-y-auto p-4 space-y-2"
        :class="isDark ? 'bg-primary-800' : 'bg-[#e5ded8]'"
      >
        <!-- Date Separator -->
        <div v-for="(group, date) in groupedMessages" :key="date">
          <div class="flex justify-center mb-4">
            <span
              class="px-3 py-1 bg-secondary-200 dark:bg-primary-700 text-secondary-600 dark:text-secondary-300 text-xs rounded-full"
            >
              {{ date }}
            </span>
          </div>

          <!-- Message Bubbles -->
          <div
            v-for="message in group"
            :key="message.id"
            :class="['flex', message.isOwnMessage ? 'justify-end' : 'justify-start']"
          >
            <div
              :class="[
                'max-w-[65%] rounded-lg px-3 py-2 relative',
                message.isOwnMessage
                  ? 'bg-accent-100 dark:bg-accent-900/30 text-primary dark:text-white'
                  : 'bg-surface dark:bg-primary-700 text-primary dark:text-white',
              ]"
            >
              <!-- Sender Name (for group chats) -->
              <p
                v-if="!message.isOwnMessage && message.senderDetails"
                class="text-xs font-medium text-accent-600 dark:text-accent-400 mb-1"
              >
                {{ message.senderDetails.name }}
              </p>

              <!-- Message Content -->
              <p class="text-sm whitespace-pre-wrap break-words">
                {{ message.content }}
              </p>

              <!-- Time and Status -->
              <div
                :class="[
                  'flex items-center justify-end gap-1 mt-1',
                  message.isOwnMessage
                    ? 'text-accent-600 dark:text-accent-400'
                    : 'text-muted-400 dark:text-muted-500',
                ]"
              >
                <span class="text-[10px]">{{
                  formatMessageTime(message.createdAt as string)
                }}</span>
                <svg
                  v-if="message.isOwnMessage && message.status"
                  :class="['w-3 h-3', message.status === 'read' ? 'text-info-500' : '']"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    v-if="message.status === 'sent'"
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                  <path
                    v-else-if="message.status === 'delivered'"
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                  <path
                    v-else-if="message.status === 'read'"
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Typing Indicator -->
        <div v-if="isTyping" class="flex justify-start">
          <div class="bg-surface dark:bg-primary-700 rounded-lg px-4 py-3">
            <div class="flex space-x-1">
              <div
                class="w-2 h-2 bg-muted-400 dark:bg-muted-500 rounded-full animate-bounce"
                style="animation-delay: 0ms"
              ></div>
              <div
                class="w-2 h-2 bg-muted-400 dark:bg-muted-500 rounded-full animate-bounce"
                style="animation-delay: 150ms"
              ></div>
              <div
                class="w-2 h-2 bg-muted-400 dark:bg-muted-500 rounded-full animate-bounce"
                style="animation-delay: 300ms"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Message Input -->
      <div class="bg-surface dark:bg-primary-900 border-t border-secondary-200 dark:border-primary-700 p-3">
        <div class="flex items-center gap-2">
          <button
            class="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-primary-800 transition-colors"
            aria-label="Attach file"
          >
            <svg
              class="w-5 h-5 text-secondary-600 dark:text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
              />
            </svg>
          </button>
          <button
            class="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-primary-800 transition-colors"
            aria-label="Emoji"
          >
            <svg
              class="w-5 h-5 text-secondary-600 dark:text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
          <input
            v-model="messageInput"
            @keyup.enter="sendMessage"
            type="text"
            placeholder="Type a message..."
            class="flex-1 px-4 py-2 bg-secondary-50 dark:bg-primary-800 border-none rounded-full text-sm placeholder-muted dark:placeholder-muted-400 text-primary dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            @click="sendMessage"
            :disabled="!messageInput.trim()"
            class="p-2 rounded-full bg-accent text-white hover:bg-accent-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Send message"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import type { Chat, Message } from '../lib/typings/index.typings'
import { mockAPI } from '../lib/mockData'

interface Props {
  chat: Chat | null
}

const props = defineProps<Props>()

const messageInput = ref('')
const messages = ref<Message[]>([])
const messagesContainer = ref<HTMLElement | null>(null)
const isTyping = ref(false)
const isDark = ref(false)

const groupedMessages = computed(() => {
  const groups: Record<string, Message[]> = {}

  messages.value.forEach((message) => {
    const date = formatDateHeader(new Date(message.createdAt as string))
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(message)
  })

  return groups
})

const formatDateHeader = (date: Date): string => {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (date.toDateString() === today.toDateString()) {
    return 'Today'
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday'
  } else {
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
    })
  }
}

const formatMessageTime = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const loadMessages = async () => {
  if (!props.chat) return

  try {
    messages.value = await mockAPI.getMessages(props.chat.groupId as string)
    scrollToBottom()
  } catch (error) {
    console.error('Failed to load messages:', error)
  }
}

const sendMessage = async () => {
  if (!messageInput.value.trim() || !props.chat) return

  try {
    const newMessage = await mockAPI.sendMessage(messageInput.value, props.chat.groupId as string)
    messages.value.push(newMessage)
    messageInput.value = ''
    scrollToBottom()
  } catch (error) {
    console.error('Failed to send message:', error)
  }
}

const toggleMembersSidebar = () => {
  // Emit event to parent to toggle sidebar
}

watch(
  () => props.chat,
  async () => {
    await loadMessages()
  },
)

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
  const observer = new MutationObserver(() => {
    isDark.value = document.documentElement.classList.contains('dark')
  })
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})
</script>
