<template>
  <div class="relative">
    <!-- Cover Banner -->
    <div class="h-56 bg-linear-to-r from-primary via-accent to-secondary"></div>
    
    <!-- Profile Info -->
    <div class="px-6 pb-6">
      <div class="flex flex-col md:flex-row  items-start md:items-end -mt-20 md:-mt-16 gap-4">
        <!-- Avatar -->
        <div class="relative ">
          <img 
            v-if="user.avatar"
            :src="user.avatar" 
            :alt="user.name"
            class="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-surface shadow-lg bg-surface"
          />
          <div
          v-else
          class="w-40 h-40 md:w-48 md:h-48 rounded-full bg-accent flex items-center justify-center font-bold text-4xl md:text-5xl">

            <div
            class="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-surface shadow-lg bg-accent/50 flex items-center justify-center text-primary font-bold text-4xl md:text-5xl"
            >
            {{ getInitials(user.name) }}
          </div>
        </div>
          <span 
            class="absolute bottom-3 right-3 w-6 h-6 rounded-full border-2 border-surface"
            :class="statusClass"
          ></span>
        </div>
        
<!-- Name and Action -->
        <div class="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4 mt-4 md:mt-0 w-full">
          <div>
            <h1 class="text-3xl md:text-4xl font-bold text-primary">{{ user.name }}</h1>
            <p class="text-secondary mt-1">{{ user.email }}</p>
            <!-- <div v-if="user.phone || user.bio" class="flex flex-col gap-1 mt-2 text-sm">
              <span v-if="user.phone" class="text-secondary flex items-center gap-1">
                <i class="pi pi-phone text-xs"></i>
                {{ user.phone }}
              </span>
              <p v-if="user.bio" class="text-secondary italic">
                {{ truncateBio(user.bio, 80) }}
              </p>
            </div> -->
            <div class="flex items-center gap-2 mt-2">
              <span 
                class="px-3 py-1 rounded-full text-sm font-medium"
                :class="roleBadgeClass"
              >
                {{ user.role }}
              </span>
              <span 
                class="flex items-center gap-1 text-sm"
                :class="statusTextClass"
              >
                <span class="w-2.5 h-2.5 rounded-full" :class="statusClass"></span>
                {{ user.status }}
              </span>
            </div>
          </div>
          
          <!-- Action Buttons -->
          <div class="flex items-center gap-3">
            <slot name="actions"></slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { User } from '../../../../lib/typings/index.typings'
import { getInitials } from '@/helper'

interface Props {
  user: User
}

const props = defineProps<Props>()

const statusClass = computed(() => {
  switch (props.user.status) {
    case 'online': return 'bg-green-500'
    case 'away': return 'bg-yellow-500'
    case 'offline': return 'bg-gray-400'
    default: return 'bg-gray-400'
  }
})

const statusTextClass = computed(() => {
  switch (props.user.status) {
    case 'online': return 'text-green-500'
    case 'away': return 'text-yellow-500'
    case 'offline': return 'text-gray-400'
    default: return 'text-gray-400'
  }
})

const roleBadgeClass = computed(() => {
  switch (props.user.role) {
    case 'admin': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
    default: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  }
})

// Helper function to truncate bio text
const truncateBio = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}
</script>

