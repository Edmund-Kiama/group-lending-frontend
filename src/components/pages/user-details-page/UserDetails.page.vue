<template>
  <div class="flex flex-col h-full w-full bg-background">
    <!-- Loading State -->
    <div v-if="loading" class="flex-1 flex items-center justify-center">
      <div class="text-center">
        <i class="pi pi-spin pi-spinner text-accent text-4xl mb-4"></i>
        <p class="text-secondary">Loading user details...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="isError" class="flex-1 flex flex-col items-center justify-center p-8">
      <i class="pi pi-exclamation-triangle text-red-500 text-5xl mb-4"></i>
      <h2 class="text-2xl font-medium text-primary mb-2">Error Loading User</h2>
      <p class="text-secondary mb-4">{{ getErrorMessage() }}</p>
      <button
        @click="goBack"
        class="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-600 transition-colors"
      >
        <i class="pi pi-arrow-left mr-2"></i>
        Back to Chat
      </button>
    </div>

    <!-- User Details Content -->
    <template v-else-if="user">
      <!-- Header with gradient background -->
      <div class="bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 border-b border-muted">
        <div class="flex items-center gap-4 px-6 py-6">
          <button
            @click="goBack"
            class="p-2 rounded-full hover:bg-secondary-100 transition-colors"
            aria-label="Go back"
          >
            <i class="pi pi-arrow-left text-secondary text-xl"></i>
          </button>
          
          <!-- Avatar with border and shadow -->
          <div class="relative">
            <Avatar
              v-if="user.avatar"
              :avatar="user.avatar"
              :alt="user.name"
              :size="'xxxl'"
              class="border-4 border-surface shadow-lg"
            />
            <img
              v-else
              :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`"
              :alt="user.name"
              class="w-24 h-24 rounded-full border-4 border-surface shadow-lg"
            />
            <!-- Status indicator dot -->
            <span 
              class="absolute bottom-1 right-1 w-6 h-6 rounded-full border-2 border-surface"
              :class="statusClass"
            ></span>
          </div>
          
          <div class="flex-1">
            <h1 class="text-2xl font-bold text-primary flex items-center gap-2">
              {{ user.name }}
              <i
                v-if="user.isVerified"
                class="pi pi-verified text-accent text-xl"
                title="Verified"
              ></i>
            </h1>
            <p class="text-secondary text-sm mt-1">{{ user.email }}</p>
            <div class="flex items-center gap-2 mt-2">
              <!-- Role badge -->
              <span 
                class="px-3 py-0.5 rounded-full text-xs font-medium"
                :class="roleBadgeClass"
              >
                {{ user.role }}
              </span>
              <!-- Status text -->
              <span 
                class="flex items-center gap-1 text-sm capitalize"
                :class="statusTextClass"
              >
                <span class="w-2 h-2 rounded-full" :class="statusClass"></span>
                {{ user.status || 'offline' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- User Info Section -->
      <div class="flex-1 overflow-y-auto p-6">
        <div class="bg-surface rounded-xl border border-muted shadow-sm p-6 space-y-6">
          <!-- Name -->
          <div class="flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-colors">
            <div class="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <i class="pi pi-user text-accent"></i>
            </div>
            <div class="flex-1">
              <p class="text-xs text-secondary uppercase tracking-wider font-medium mb-1">Name</p>
              <p class="text-primary font-medium text-lg">{{ user.name }}</p>
            </div>
          </div>

          <!-- Phone Number -->
          <div class="flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-colors">
            <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <i class="pi pi-phone text-primary"></i>
            </div>
            <div class="flex-1">
              <p class="text-xs text-secondary uppercase tracking-wider font-medium mb-1">Phone Number</p>
              <p class="text-primary text-lg">{{ user.phone || 'Not provided' }}</p>
            </div>
          </div>

          <!-- Last Active -->
          <div class="flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-colors">
            <div class="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <i class="pi pi-clock text-accent"></i>
            </div>
            <div class="flex-1">
              <p class="text-xs text-secondary uppercase tracking-wider font-medium mb-1">Last Active</p>
              <p class="text-primary text-lg">{{ formatLastActive(userLastActive) }}</p>
            </div>
          </div>

          <!-- Status -->
          <div class="flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-colors">
            <div class="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
              <i class="pi pi-circle-fill text-green-500"></i>
            </div>
            <div class="flex-1">
              <p class="text-xs text-secondary uppercase tracking-wider font-medium mb-1">Status</p>
              <p class="text-primary capitalize text-lg">{{ user.status || 'offline' }}</p>
            </div>
          </div>

          <!-- Bio -->
          <div v-if="user.bio" class="flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-colors">
            <div class="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">
              <i class="pi pi-book text-purple-500"></i>
            </div>
            <div class="flex-1">
              <p class="text-xs text-secondary uppercase tracking-wider font-medium mb-1">Bio</p>
              <p class="text-primary text-lg">{{ user.bio }}</p>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserById } from '../../../lib/apis/user/get-user-by-id.api'
import Avatar from '@/components/ui/Avatar.vue'

const route = useRoute()
const router = useRouter()

// Get user ID from route params (cast to string)
const id = route.params.userId as string

// Use Vue Query for fetching user details
const {
  data: user,
  isLoading: loading,
  isError,
  error: errorMessage
} = useUserById(id)

// Go back to chat
const goBack = () => {
  router.push('/')
}

// Format last active time
// Note: lastActive may be returned by API even if not in type definition
const formatLastActive = (lastActive?: string): string => {
  if (!lastActive) return 'Never'

  const date = new Date(lastActive)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Get error message
const getErrorMessage = () => {
  if (errorMessage.value) {
    return errorMessage.value instanceof Error
      ? errorMessage.value.message
      : 'Failed to load user details. Please try again.'
  }
  return 'Failed to load user details. Please try again.'
}

// Status indicator class
const statusClass = computed(() => {
  switch (user.value?.status) {
    case 'online': return 'bg-green-500'
    case 'away': return 'bg-yellow-500'
    case 'offline': return 'bg-gray-400'
    default: return 'bg-gray-400'
  }
})

// Status text class
const statusTextClass = computed(() => {
  switch (user.value?.status) {
    case 'online': return 'text-green-500'
    case 'away': return 'text-yellow-500'
    case 'offline': return 'text-gray-400'
    default: return 'text-gray-400'
  }
})

// Role badge class
const roleBadgeClass = computed(() => {
  switch (user.value?.role) {
    case 'admin': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
    default: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  }
})

// Safely access lastActive (may be returned by API even if not in type definition)
const userLastActive = computed(() => (user.value as any)?.lastActive)
</script>
