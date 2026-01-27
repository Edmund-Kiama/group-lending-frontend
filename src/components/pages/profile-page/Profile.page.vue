<template>
  <div class="min-h-screen bg-background">
    <!-- Toast Notification -->
    <NotificationToast 
      :show="toast.show" 
      :message="toast.message" 
      :type="toast.type"
    />

    <!-- Loading State -->
    <div v-if="isLoading" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <i class="pi pi-spin pi-spinner text-4xl text-primary"></i>
        <p class="mt-4 text-secondary">Loading profile...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <i class="pi pi-exclamation-triangle text-4xl text-red-500"></i>
        <p class="mt-4 text-secondary">Failed to load profile</p>
        <button @click="handleRefetch" class="mt-4 px-4 py-2 bg-primary text-white rounded-lg">
          Retry
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <div v-else-if="profileData" class="w-full mx-auto">
      <!-- Profile Header -->
      <ProfileHeader :user="profileData.data.user">
        <template #actions>
          <ProfileActions
            :is-dark="themeStore.isDark"
            :unread-notifications="profileData.data.stats.unreadNotifications"
            @go-to-notifications="goToNotifications"
            @toggle-theme="toggleTheme"
            @go-to-settings="goToSettings"
            @edit-profile="editProfile"
          />
        </template>
      </ProfileHeader>

      <!-- Content Grid -->
      <div class="px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-6">
<!-- About Section -->
          <ProfileAbout :user="profileData.data.user">
            <template #badges>
              <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                <i class="pi pi-calendar mr-1"></i>
                Member since {{ formatDate(profileData.data.user.createdAt) }}
              </span>
              <span 
                v-if="profileData.data.user.isVerified"
                class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
              >
                <i class="pi pi-check-circle mr-1"></i>
                Verified Account
              </span>
              <button 
                v-else
                @click="verifyAccount"
                :disabled="isVerifying"
                class="px-3 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 rounded-full text-sm hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i v-if="isVerifying" class="pi pi-spin pi-spinner mr-1"></i>
                <i v-else class="pi pi-exclamation-circle mr-1"></i>
                {{ isVerifying ? 'Sending...' : 'Verify Account' }}
              </button>
            </template>
          </ProfileAbout>

          <!-- User Information -->
          <ProfileInfo :user="profileData.data.user" />

          <!-- Group Statistics -->
          <ProfileStats
            title="Group Statistics"
            :stats="groupStatsList"
          />

          <!-- Meeting Statistics -->
          <ProfileStats
            title="Meeting Statistics"
            :stats="meetingStatsList"
          />

          <!-- Election & Voting Statistics -->
          <ProfileStats
            title="Elections & Voting"
            :stats="electionStatsList"
          />

          <!-- Communication Statistics -->
          <ProfileStats
            title="Communication"
            :stats="communicationStatsList"
          />
        </div>

        <!-- Sidebar -->
        <div class="sticky top-0 self-start mt-6 max-h-[calc(100vh-3rem)] overflow-y-auto pb-6 space-y-6">
          <!-- Notification Summary -->
          <ProfileNotificationSummary
            :total="profileData.data.stats.totalNotifications"
            :unread="profileData.data.stats.unreadNotifications"
            :read="profileData.data.stats.readNotifications"
            @view-all="goToNotifications"
          />

          <!-- Invite Statistics -->
          <ProfileInviteStats
            :sent="profileData.data.stats.invitesSent"
            :accepted="profileData.data.stats.invitesAccepted"
            :declined="profileData.data.stats.invitesDeclined"
            :pending="profileData.data.stats.invitesPending"
          />

          <!-- Activity Summary -->
          <ProfileActivitySummary :items="profileData.data.activitySummary" />

          <!-- Quick Actions -->
          <ProfileQuickActions
            :actions="quickActions"
            @action="handleQuickAction"
          />

          <!-- Logout Button -->
          <ProfileLogout @logout="logout" />

          <!-- Danger Zone -->
          <ProfileDangerZone @delete-account="showDeleteConfirmation" />
        </div>
      </div>
    </div>

    <!-- Delete Account Confirmation Modal -->
    <div v-if="isDeleteModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div class="bg-surface rounded-xl p-6 shadow-xl max-w-md w-full mx-4">
        <div class="flex items-center gap-4 mb-4">
          <div class="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <i class="pi pi-exclamation-triangle text-destructive text-xl"></i>
          </div>
          <div>
            <h3 class="text-lg font-semibold text-text-primary">Delete Account</h3>
            <p class="text-sm text-text-secondary">This action cannot be undone</p>
          </div>
        </div>
        
        <p class="text-text-secondary mb-6">
          Are you sure you want to delete your account? All your data will be permanently removed. 
          You will be logged out immediately after deletion.
        </p>
        
        <div class="flex gap-3 justify-end">
          <button 
            @click="closeDeleteModal"
            :disabled="isDeleting"
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button 
            @click="confirmDeleteAccount"
            :disabled="isDeleting"
            class="px-4 py-2 bg-destructive text-white rounded-lg font-medium hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="isDeleting" class="pi pi-spin pi-spinner"></i>
            <i v-else class="pi pi-trash"></i>
            {{ isDeleting ? 'Deleting...' : 'Delete Account' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Edit Profile Modal -->
    <EditProfileModal
      ref="editProfileModalRef"
      :is-open="isEditModalOpen"
      :user="profileData?.data.user || null"
      :is-loading="isUpdatingProfile"
      @close="closeEditModal"
      @submit="handleEditProfile"
    />

    <!-- Create Group Modal -->
    <CreateGroupModal
      ref="createGroupModalRef"
      :is-open="isCreateGroupModalOpen"
      @close="closeCreateGroupModal"
      @created="handleCreateGroup"
    />

    <!-- Schedule Meeting Modal -->
    <CreateMeetingModal
      :is-open="isScheduleMeetingModalOpen"
      :groups="availableGroups"
      :loading="isCreatingMeeting"
      @close="closeScheduleMeetingModal"
      @submit="handleCreateMeeting"
    />

    <!-- Create Election Modal -->
    <CreateElectionModal
      :is-open="isCreateElectionModalOpen"
      :groups="availableGroups"
      :loading="isCreatingElection"
      @close="closeCreateElectionModal"
      @submit="handleCreateElection"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { User } from '../../../lib/typings/index.typings'
import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'
import { useUserProfile } from '@/lib/apis/user/get-user-profile.api'
import { useRequestVerification } from '@/lib/apis/user/request-verification.api'
import { useUpdateProfile, type EditProfileFormData } from '@/lib/apis/user/update-profile.api'

// Import components
import ProfileHeader from './_components/ProfileHeader.vue'
import ProfileActions from './_components/ProfileActions.vue'
import ProfileAbout from './_components/ProfileAbout.vue'
import ProfileInfo from './_components/ProfileInfo.vue'
import ProfileStats from './_components/ProfileStats.vue'
import ProfileNotificationSummary from './_components/ProfileNotificationSummary.vue'
import ProfileInviteStats from './_components/ProfileInviteStats.vue'
import ProfileActivitySummary from './_components/ProfileActivitySummary.vue'
import ProfileQuickActions from './_components/ProfileQuickActions.vue'
import ProfileLogout from './_components/ProfileLogout.vue'
import ProfileDangerZone from './_components/ProfileDangerZone.vue'
import NotificationToast from '@/components/pages/setting-page/_components/NotificationToast.vue'
import EditProfileModal from './_components/EditProfileModal.vue'
import CreateGroupModal from './_components/CreateGroupModal.vue'
import CreateMeetingModal from '../meeting-page/_components/CreateMeetingModal.vue'
import CreateElectionModal from '../election-page/_components/CreateElectionModal.vue'
import { useCreateGroupMutation } from '@/lib/apis/group/create-group.api'
import { useUserGroups } from '@/lib/apis/group/list-user-groups.api'
import { useCreateMeetingMutation } from '@/lib/apis/meeting/create-meeting.api'
import { useCreateElectionMutation } from '@/lib/apis/election/create-election.api'
import { useSoftDeleteUserMutation } from '@/lib/apis/soft-deletes/soft-delete-user.api'
import type { Group, MeetingTime, CreateElectionRequest } from '../../../lib/typings/index.typings'

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Fetch user profile from API
const { data: profileData, isLoading, error, refetch } = useUserProfile()

// Toast state
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Edit modal state
const isEditModalOpen = ref(false)
const isUpdatingProfile = ref(false)
const editProfileModalRef = ref<InstanceType<typeof EditProfileModal> | null>(null)

// Create Group modal state
const isCreateGroupModalOpen = ref(false)
const createGroupModalRef = ref<InstanceType<typeof CreateGroupModal> | null>(null)

// Schedule Meeting modal state
const isScheduleMeetingModalOpen = ref(false)
const isCreatingMeeting = ref(false)

// Delete Account modal state
const isDeleteModalOpen = ref(false)
const isDeleting = ref(false)

// Create Election modal state
const isCreateElectionModalOpen = ref(false)
const isCreatingElection = ref(false)

// Get current user ID
const currentUser = authStore.getUser()
const currentUserId = currentUser._id

// Fetch user's groups for schedule meeting modal
const { data: groupsData } = useUserGroups(currentUserId)

// Transform UserGroupMembership[] to Group[]
const availableGroups = computed<Group[]>(() => {
  if (!groupsData.value) return []
  return groupsData.value.map((membership: any) => membership.group)
})

// Show toast notification
const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

// Handle refetch for retry button
const handleRefetch = () => {
  refetch()
}

// Statistics Lists
const groupStatsList = computed(() => [
  { icon: 'pi pi-users', label: 'Groups Joined', value: profileData.value?.data.stats.groupsJoined || 0 },
  { icon: 'pi pi-plus-circle', label: 'Groups Created', value: profileData.value?.data.stats.groupsCreated || 0 },
  { icon: 'pi pi-shield', label: 'Admin Of', value: profileData.value?.data.stats.groupsAdminOf || 0 },
  { icon: 'pi pi-eye', label: 'Moderator Of', value: profileData.value?.data.stats.groupsModeratorOf || 0 }
])

const meetingStatsList = computed(() => [
  { icon: 'pi pi-calendar-plus', label: 'Hosted', value: profileData.value?.data.stats.meetingsHosted || 0 },
  { icon: 'pi pi-check-circle', label: 'Attended', value: profileData.value?.data.stats.meetingsAttended || 0 },
  { icon: 'pi pi-clock', label: 'Pending', value: profileData.value?.data.stats.meetingsPending || 0 },
  { icon: 'pi pi-times-circle', label: 'Declined', value: profileData.value?.data.stats.meetingsDeclined || 0 }
])

const electionStatsList = computed(() => [
  { icon: 'pi pi-check-square', label: 'Votes Cast', value: profileData.value?.data.stats.electionsVoted || 0 },
  { icon: 'pi pi-trophy', label: 'Elections Won', value: profileData.value?.data.stats.electionsWon || 0 },
  { icon: 'pi pi-bolt', label: 'Active', value: profileData.value?.data.stats.electionsActive || 0 },
  { icon: 'pi pi-file-edit', label: 'Positions', value: profileData.value?.data.stats.positionsApplied || 0 }
])

const communicationStatsList = computed(() => [
  { icon: 'pi pi-send', label: 'Messages Sent', value: profileData.value?.data.stats.messagesSent || 0 },
  { icon: 'pi pi-comments', label: 'Active Chats', value: profileData.value?.data.stats.chatsActive || 0 },
  { icon: 'pi pi-user-plus', label: 'Invited', value: profileData.value?.data.stats.groupsInvited || 0 },
  { icon: 'pi pi-star', label: 'Favorites', value: 3 }
])

// Quick actions
const quickActions = [
  { 
    id: 'create-group', 
    label: 'Create Group', 
    icon: 'pi pi-users',
    class: 'bg-accent/10 text-accent hover:bg-accent/20'
  },
  { 
    id: 'schedule-meeting', 
    label: 'Schedule Meeting', 
    icon: 'pi pi-calendar-clock',
    class: 'bg-primary/10 text-primary hover:bg-primary/20'
  },
  { 
    id: 'create-election', 
    label: 'Create Election', 
    icon: 'pi pi-check-square',
    class: 'bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20'
  },
]

// Format date helper
const formatDate = (date: Date | string | undefined): string => {
  if (!date) return 'N/A'
  const d = new Date(date as string)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Navigation handlers
const toggleTheme = () => {
  themeStore.toggleTheme()
}

const goToNotifications = () => {
  router.push('/notifications')
}

const goToSettings = () => {
  router.push('/profile/settings')
}

const logout = () => {
  authStore.logout()
  router.push('/login')
}

const editProfile = () => {
  isEditModalOpen.value = true
}

const closeEditModal = () => {
  isEditModalOpen.value = false
}

const closeCreateGroupModal = () => {
  isCreateGroupModalOpen.value = false
}

const closeScheduleMeetingModal = () => {
  isScheduleMeetingModalOpen.value = false
}

const closeCreateElectionModal = () => {
  isCreateElectionModalOpen.value = false
}

const handleCreateMeeting = (data: {
  groupId: string
  location: string
  time: MeetingTime
  invited?: string[]
  notes?: string
}) => {
  isCreatingMeeting.value = true
  createMeetingMutation.mutate(data, {
    onSuccess: () => {
      isCreatingMeeting.value = false
      showToast('Meeting created successfully!', 'success')
      isScheduleMeetingModalOpen.value = false
    },
    onError: (error: any) => {
      isCreatingMeeting.value = false
      const errorMessage = error.response?.data?.message || 'Failed to create meeting'
      showToast(errorMessage, 'error')
    }
  })
}

const handleEditProfile = (data: EditProfileFormData) => {
  isUpdatingProfile.value = true
  mutateUpdateProfile(data)
}

const handleCreateGroup = (data: { name: string; description: string }) => {
  // Set loading state in modal
  if (createGroupModalRef.value) {
    createGroupModalRef.value.loadingState = true
  }
  
  mutateCreateGroup(data)
}

// Delete Account functions
const showDeleteConfirmation = () => {
  isDeleteModalOpen.value = true
}

const closeDeleteModal = () => {
  isDeleteModalOpen.value = false
}

const confirmDeleteAccount = () => {
  const currentUser = authStore.getUser()
  const userId = currentUser?._id
  
  if (!userId) {
    showToast('Unable to get user information', 'error')
    return
  }
  
  isDeleting.value = true
  
  softDeleteUserMutation.mutate(userId, {
    onSuccess: (data) => {
      isDeleting.value = false
      isDeleteModalOpen.value = false
      showToast(data.message || 'Account deleted successfully', 'success')
      
      // Log out the user after successful deletion
      setTimeout(() => {
        authStore.logout()
        router.push('/login')
      }, 1500)
    },
    onError: (error: any) => {
      isDeleting.value = false
      const errorMessage = error.response?.data?.message || 'Failed to delete account'
      showToast(errorMessage, 'error')
    }
  })
}

// Soft delete user mutation
const softDeleteUserMutation = useSoftDeleteUserMutation()

const verifyAccount = () => {
  mutateVerification()
}

const { mutate: mutateVerification, isPending: isVerifying } = useRequestVerification({
  onSuccess: (data) => {
    showToast(data.message, 'success')
  },
  onError: (error: any) => {
    const errorMessage = error.response?.data?.message || 'Failed to send verification email'
    showToast(errorMessage, 'error')
  }
})

const { mutate: mutateUpdateProfile } = useUpdateProfile({
  onSuccess: (data) => {
    isUpdatingProfile.value = false
    isEditModalOpen.value = false
    // Show toast in modal
    editProfileModalRef.value?.showToastMessage(data.message || 'Profile updated successfully', 'success')
  },
  onError: (error: any) => {
    isUpdatingProfile.value = false
    const errorMessage = error.response?.data?.message || 'Failed to update profile'
    // Show toast in modal
    editProfileModalRef.value?.showToastMessage(errorMessage, 'error')
  }
})

const { mutate: mutateCreateGroup } = useCreateGroupMutation({
  onSuccess: (data) => {
    // Reset loading state
    if (createGroupModalRef.value) {
      createGroupModalRef.value.loadingState = false
    }
    // Show success toast
    showToast(data.message || 'Group created successfully', 'success')
    // Close modal
    isCreateGroupModalOpen.value = false
    // Reset form in modal
    if (createGroupModalRef.value) {
      createGroupModalRef.value.toastState.show = false
    }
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

const createMeetingMutation = useCreateMeetingMutation()

const handleCreateElection = (data: CreateElectionRequest) => {
  isCreatingElection.value = true
  createElectionMutation.mutate(data, {
    onSuccess: () => {
      isCreatingElection.value = false
      showToast('Election created successfully!', 'success')
      isCreateElectionModalOpen.value = false
    },
    onError: (error: any) => {
      isCreatingElection.value = false
      const errorMessage = error.response?.data?.message || 'Failed to create election'
      showToast(errorMessage, 'error')
    }
  })
}

const createElectionMutation = useCreateElectionMutation()

const handleQuickAction = (id: string) => {
  switch (id) {
    case 'create-group':
      isCreateGroupModalOpen.value = true
      break
    case 'schedule-meeting':
      isScheduleMeetingModalOpen.value = true
      break
    case 'create-election':
      isCreateElectionModalOpen.value = true
      break
    default:
      console.log('Quick action clicked:', id)
  }
}
</script>

<style scoped>
/* Smooth animations */
* {
  transition-property: background-color, border-color, color;
  transition-duration: 150ms;
  transition-timing-function: ease-in-out;
}
</style>

