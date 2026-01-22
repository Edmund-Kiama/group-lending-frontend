<template>
  <div class="flex flex-col h-full w-full bg-background">
    <!-- Loading State -->
    <div v-if="loading" class="flex-1 flex items-center justify-center">
      <div class="text-center">
        <i class="pi pi-spin pi-spinner text-accent text-4xl mb-4"></i>
        <p class="text-secondary">Loading group details...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex-1 flex flex-col items-center justify-center p-8">
      <i class="pi pi-exclamation-triangle text-red-500 text-5xl mb-4"></i>
      <h2 class="text-2xl font-medium text-primary mb-2">Error Loading Group</h2>
      <p class="text-secondary mb-4">{{ error }}</p>
      <button
        @click="goBack"
        class="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-600 transition-colors"
      >
        <i class="pi pi-arrow-left mr-2"></i>
        Back to Chat
      </button>
    </div>

    <!-- Group Details Content -->
    <template v-else-if="group">
      <!-- Header -->
      <div class="bg-surface border-b border-muted">
        <div class="flex items-center gap-4 px-4 py-4">
          <button
            @click="goBack"
            class="p-2 rounded-full hover:bg-secondary-100 transition-colors"
            aria-label="Go back"
          >
            <i class="pi pi-arrow-left text-secondary text-xl"></i>
          </button>
          <div class="flex items-center gap-3">
            <img
              :src="group.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(group.name)}&background=random`"
              :alt="group.name"
              class="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <h1 class="text-xl font-semibold text-primary">{{ group.name }}</h1>
              <p class="text-sm text-secondary">{{ group.memberCount }} members</p>
            </div>
          </div>
          <div class="ml-auto flex items-center gap-2">
            <button
              v-if="group.isCreator"
              @click="showDeleteModal = true"
              class="p-2 rounded-full hover:bg-red-100 text-red-500 transition-colors"
              aria-label="Delete group"
            >
              <i class="pi pi-trash text-xl"></i>
            </button>
            <button
              v-if="group.isMember && !group.isCreator"
              @click="showLeaveModal = true"
              class="p-2 rounded-full hover:bg-orange-100 text-orange-500 transition-colors"
              aria-label="Leave group"
            >
              <i class="pi pi-sign-out text-xl"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Scrollable Content -->
      <div class="flex-1 overflow-y-auto p-4 space-y-6">
        <!-- Group Info Section -->
        <div class="bg-surface rounded-lg border border-muted p-4">
          <h2 class="text-lg font-medium text-primary mb-3">Group Info</h2>
          
          <!-- Description -->
          <div class="mb-4">
            <p class="text-sm text-secondary mb-1">Description</p>
            <p class="text-primary">{{ group.description || 'No description provided' }}</p>
          </div>

          <!-- Created By -->
          <div class="mb-4">
            <p class="text-sm text-secondary mb-1">Created by</p>
            <div class="flex items-center gap-2">
              <img
                :src="group.createdBy?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(group.createdBy?.name || 'Unknown')}&background=random`"
                :alt="group.createdBy?.name"
                class="w-6 h-6 rounded-full"
              />
              <span class="text-primary">{{ group.createdBy?.name || 'Unknown' }}</span>
            </div>
          </div>

          <!-- Created At -->
          <div>
            <p class="text-sm text-secondary mb-1">Created on</p>
            <p class="text-primary">{{ formatDate(group.createdAt as string) }}</p>
          </div>
        </div>

        <!-- Members Section -->
        <div class="bg-surface rounded-lg border border-muted p-4">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-medium text-primary">Members</h2>
            <span class="px-2 py-1 bg-muted text-secondary text-xs rounded-full">
              {{ group.memberCount }}
            </span>
          </div>

          <!-- Admin (Creator) -->
          <div v-if="creatorMember" class="mb-4">
            <p class="text-xs text-secondary uppercase tracking-wide mb-2">Admin</p>
            <div class="flex items-center justify-between p-2 bg-accent/10 rounded-lg">
              <div class="flex items-center gap-3">
                <img
                  :src="creatorMember.user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(creatorMember.user?.name || 'Unknown')}&background=7c3aed&color=fff`"
                  :alt="creatorMember.user?.name"
                  class="w-10 h-10 rounded-full"
                />
                <div>
                  <p class="font-medium text-primary">{{ creatorMember.user?.name }}</p>
                  <p class="text-xs text-secondary">{{ creatorMember.user?.email }}</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">Admin</span>
              </div>
            </div>
          </div>

          <!-- Members List -->
          <div v-if="regularMembers.length > 0">
            <p class="text-xs text-secondary uppercase tracking-wide mb-2">Members</p>
            <div class="space-y-2">
              <div
                v-for="member in regularMembers"
                :key="member._id"
                class="flex items-center justify-between p-2 hover:bg-muted/50 rounded-lg transition-colors"
              >
                <div class="flex items-center gap-3">
                  <img
                    :src="member.user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.user?.name || 'Unknown')}&background=random`"
                    :alt="member.user?.name"
                    class="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p class="font-medium text-primary">{{ member.user?.name }}</p>
                    <p class="text-xs text-secondary">{{ member.user?.email }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <span
                    :class="[
                      'w-2 h-2 rounded-full',
                      member.user?.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    ]"
                  ></span>
                  <span class="text-xs text-secondary capitalize">{{ member.user?.status || 'offline' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="text-center py-4 text-secondary">
            <i class="pi pi-users text-3xl mb-2"></i>
            <p>No other members</p>
          </div>
        </div>

        <!-- Group Actions Section -->
        <div v-if="group.isMember && !group.isCreator" class="bg-surface rounded-lg border border-red-200 p-4">
          <h2 class="text-lg font-medium text-red-600 mb-3">Danger Zone</h2>
          <p class="text-sm text-secondary mb-4">
            If you leave this group, you will no longer be able to see messages or participate in activities.
          </p>
          <button
            @click="showLeaveModal = true"
            class="w-full px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
          >
            <i class="pi pi-sign-out mr-2"></i>
            Leave Group
          </button>
        </div>
      </div>

      <!-- Delete Group Modal -->
      <div v-if="showDeleteModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-surface rounded-lg p-6 w-full max-w-md mx-4">
          <h3 class="text-lg font-semibold text-primary mb-2">Delete Group</h3>
          <p class="text-secondary mb-4">
            Are you sure you want to delete "{{ group.name }}"? This action cannot be undone and all members will be removed.
          </p>
          <div class="flex justify-end gap-2">
            <button
              @click="showDeleteModal = false"
              class="px-4 py-2 text-secondary hover:bg-muted rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              @click="handleDeleteGroup"
              :disabled="deleting"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              <i v-if="deleting" class="pi pi-spin pi-spinner mr-2"></i>
              {{ deleting ? 'Deleting...' : 'Delete Group' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Leave Group Modal -->
      <div v-if="showLeaveModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-surface rounded-lg p-6 w-full max-w-md mx-4">
          <h3 class="text-lg font-semibold text-primary mb-2">Leave Group</h3>
          <p class="text-secondary mb-4">
            Are you sure you want to leave "{{ group.name }}"? You will need to be invited again to rejoin.
          </p>
          <div class="flex justify-end gap-2">
            <button
              @click="showLeaveModal = false"
              class="px-4 py-2 text-secondary hover:bg-muted rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              @click="handleLeaveGroup"
              :disabled="leaving"
              class="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50"
            >
              <i v-if="leaving" class="pi pi-spin pi-spinner mr-2"></i>
              {{ leaving ? 'Leaving...' : 'Leave Group' }}
            </button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { GroupWithDetails, GroupMemberWithUser } from '../../../lib/typings/index.typings'
import { currentUser, groupMockAPI } from '../../../lib/mockData'

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const error = ref<string | null>(null)
const group = ref<GroupWithDetails | null>(null)
const showDeleteModal = ref(false)
const showLeaveModal = ref(false)
const deleting = ref(false)
const leaving = ref(false)

// Get group ID from route params
const groupId = computed(() => route.params.groupId as string)

// Separate creator from regular members
const creatorMember = computed(() => {
  if (!group.value?.members) return null
  return group.value.members.find(m => m.role === 'admin')
})

const regularMembers = computed(() => {
  if (!group.value?.members) return []
  return group.value.members.filter(m => m.role !== 'admin')
})

// Format date helper
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Go back to chat
const goBack = () => {
  router.push('/')
}

// Load group details
const loadGroupDetails = async () => {
  loading.value = true
  error.value = null
  
  try {
    // For mock data, we'll simulate loading
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // In real app, this would be an API call
    group.value = {
      _id: groupId.value,
      name: 'Family Group',
      avatar: 'https://ui-avatars.com/api/?name=Family&background=10b981&color=fff',
      description: 'Family updates and announcements. We use this group to share important updates about family events, gatherings, and important news.',
      createdBy: {
        _id: 'user_1',
        name: 'Alice Johnson',
        avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=7c3aed&color=fff',
        email: 'alice@example.com',
        status: 'online',
        role: 'member',
      },
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      memberCount: 5,
      members: [
        {
          _id: 'member_1',
          user: {
            _id: 'user_1',
            name: 'Alice Johnson',
            avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=7c3aed&color=fff',
            email: 'alice@example.com',
            status: 'online',
            role: 'member',
          },
          role: 'admin',
          joinedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          _id: 'member_2',
          user: {
            _id: 'user_2',
            name: 'Bob Smith',
            avatar: 'https://ui-avatars.com/api/?name=Bob+Smith&background=059669&color=fff',
            email: 'bob@example.com',
            status: 'online',
            role: 'member',
          },
          role: 'member',
          joinedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          _id: 'member_3',
          user: {
            _id: 'user_3',
            name: 'Carol White',
            avatar: 'https://ui-avatars.com/api/?name=Carol+White&background=dc2626&color=fff',
            email: 'carol@example.com',
            status: 'away',
            role: 'member',
          },
          role: 'member',
          joinedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          _id: 'member_4',
          user: {
            _id: 'user_current',
            name: 'John Doe',
            avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random',
            email: 'john@example.com',
            status: 'online',
            role: 'member',
          },
          role: 'member',
          joinedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          _id: 'member_5',
          user: {
            _id: 'user_5',
            name: 'Emma Davis',
            avatar: 'https://ui-avatars.com/api/?name=Emma+Davis&background=2563eb&color=fff',
            email: 'emma@example.com',
            status: 'offline',
            role: 'member',
          },
          role: 'member',
          joinedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
      isCreator: currentUser._id === 'user_1', // Change to false to test non-creator view
      isMember: true,
    }
  } catch (err) {
    error.value = 'Failed to load group details. Please try again.'
    console.error('Error loading group details:', err)
  } finally {
    loading.value = false
  }
}

// Handle delete group
const handleDeleteGroup = async () => {
  if (!group.value) return
  
  deleting.value = true
  try {
    // In real app, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    showDeleteModal.value = false
    router.push('/')
  } catch (err) {
    console.error('Error deleting group:', err)
  } finally {
    deleting.value = false
  }
}

// Handle leave group
const handleLeaveGroup = async () => {
  if (!group.value) return
  
  leaving.value = true
  try {
    // In real app, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    showLeaveModal.value = false
    router.push('/')
  } catch (err) {
    console.error('Error leaving group:', err)
  } finally {
    leaving.value = false
  }
}

// Load on mount
onMounted(() => {
  loadGroupDetails()
})
</script>

