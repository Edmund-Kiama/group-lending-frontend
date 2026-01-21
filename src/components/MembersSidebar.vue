<template>
  <div
    class="h-full bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 flex flex-col transition-all duration-300"
    :class="isOpen ? 'w-80' : 'w-0 overflow-hidden'"
  >
    <!-- Header -->
    <div class="p-4 border-b border-gray-200 dark:border-gray-700">
      <div class="flex items-center justify-between">
        <h3 class="font-semibold text-gray-900 dark:text-white">Group Members</h3>
        <button
          @click="$emit('close')"
          class="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <svg
            class="w-5 h-5 text-gray-600 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Members List -->
    <div class="flex-1 overflow-y-auto p-4">
      <!-- Admin Section -->
      <div v-if="admins.length > 0" class="mb-6">
        <h4
          class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3"
        >
          Admin ({{ admins.length }})
        </h4>
        <ul class="space-y-2">
          <li
            v-for="member in admins"
            :key="member._id"
            class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <div class="relative">
              <img
                :src="member.avatar"
                :alt="member.name"
                class="w-10 h-10 rounded-full object-cover"
              />
              <span
                :class="[
                  'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-gray-900',
                  getStatusColor(member.status),
                ]"
              ></span>
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-medium text-gray-900 dark:text-white truncate">
                {{ member.name }}
              </p>
              <p class="text-xs text-gray-500 dark:text-gray-400">
                {{ getStatusText(member.status) }}
              </p>
            </div>
            <span
              class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs rounded-full"
            >
              Admin
            </span>
          </li>
        </ul>
      </div>

      <!-- Members Section -->
      <div>
        <h4
          class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3"
        >
          Members ({{ members.length }})
        </h4>
        <ul class="space-y-2">
          <li
            v-for="member in members"
            :key="member._id"
            class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <div class="relative">
              <img
                :src="member.avatar"
                :alt="member.name"
                class="w-10 h-10 rounded-full object-cover"
              />
              <span
                :class="[
                  'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-gray-900',
                  getStatusColor(member.status),
                ]"
              ></span>
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-medium text-gray-900 dark:text-white truncate">
                {{ member.name }}
              </p>
              <p class="text-xs text-gray-500 dark:text-gray-400">
                {{ getStatusText(member.status) }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Footer -->
    <div class="p-4 border-t border-gray-200 dark:border-gray-700">
      <button
        class="w-full px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium"
      >
        Add Members
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ChatMember } from '../lib/typings/index.typings'

interface Props {
  isOpen: boolean
  members: ChatMember[]
}

const props = defineProps<Props>()

defineEmits<{
  close: []
}>()

const admins = computed(() => props.members.filter((m) => m.role === 'admin'))
const members = computed(() => props.members.filter((m) => m.role !== 'admin'))

const getStatusColor = (status?: string): string => {
  switch (status) {
    case 'online':
      return 'bg-green-500'
    case 'away':
      return 'bg-yellow-500'
    case 'offline':
      return 'bg-gray-400'
    default:
      return 'bg-gray-400'
  }
}

const getStatusText = (status?: string): string => {
  switch (status) {
    case 'online':
      return 'Online'
    case 'away':
      return 'Away'
    case 'offline':
      return 'Offline'
    default:
      return 'Unknown'
  }
}
</script>
