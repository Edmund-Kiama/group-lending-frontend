<template>
  <div class="min-h-screen bg-background">
    <!-- Main Container -->
    <div class="w-full mx-auto">
      <!-- Profile Header -->
      <ProfileHeader :user="user">
        <template #actions>
          <ProfileActions
            :is-dark="themeStore.isDark"
            :unread-notifications="stats.unreadNotifications"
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
          <ProfileAbout>
            <template #badges>
              <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                <i class="pi pi-calendar mr-1"></i>
                Member since {{ formatDate(user.createdAt) }}
              </span>
              <span class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                <i class="pi pi-check-circle mr-1"></i>
                Verified Account
              </span>
            </template>
          </ProfileAbout>

          <!-- User Information -->
          <ProfileInfo :user="user" />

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
            :total="stats.totalNotifications"
            :unread="stats.unreadNotifications"
            :read="stats.readNotifications"
            @view-all="goToNotifications"
          />

          <!-- Invite Statistics -->
          <ProfileInviteStats
            :sent="stats.invitesSent"
            :accepted="stats.invitesAccepted"
            :declined="stats.invitesDeclined"
            :pending="stats.invitesPending"
          />

          <!-- Activity Summary -->
          <ProfileActivitySummary :items="activityItems" />

          <!-- Quick Actions -->
          <ProfileQuickActions
            :actions="quickActions"
            @action="handleQuickAction"
          />

          <!-- Logout Button -->
          <ProfileLogout @logout="logout" />

          <!-- Danger Zone -->
          <ProfileDangerZone @delete-account="deleteAccount" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { currentUser } from '../../../lib/mockData'
import type { User } from '../../../lib/typings/index.typings'
import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'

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

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Use mock user data (in production, this would come from a store/API)
const user = computed<User>(() => currentUser as User)

// Comprehensive statistics based on all backend models
const stats = {
  // Group stats
  groupsJoined: 8,
  groupsCreated: 3,
  groupsAdminOf: 2,
  groupsModeratorOf: 1,
  
  // Meeting stats
  meetingsHosted: 5,
  meetingsAttended: 12,
  meetingsPending: 3,
  meetingsDeclined: 2,
  
  // Election stats
  electionsVoted: 7,
  electionsWon: 2,
  electionsActive: 1,
  positionsApplied: 4,
  
  // Communication stats
  messagesSent: 156,
  chatsActive: 4,
  groupsInvited: 15,
  
  // Notification stats
  totalNotifications: 48,
  unreadNotifications: 5,
  readNotifications: 43,
  
  // Invite stats
  invitesSent: 12,
  invitesAccepted: 8,
  invitesDeclined: 2,
  invitesPending: 2
}

// Statistics Lists
const groupStatsList = computed(() => [
  { icon: 'pi pi-users', label: 'Groups Joined', value: stats.groupsJoined },
  { icon: 'pi pi-plus-circle', label: 'Groups Created', value: stats.groupsCreated },
  { icon: 'pi pi-shield', label: 'Admin Of', value: stats.groupsAdminOf },
  { icon: 'pi pi-eye', label: 'Moderator Of', value: stats.groupsModeratorOf }
])

const meetingStatsList = computed(() => [
  { icon: 'pi pi-calendar-plus', label: 'Hosted', value: stats.meetingsHosted },
  { icon: 'pi pi-check-circle', label: 'Attended', value: stats.meetingsAttended },
  { icon: 'pi pi-clock', label: 'Pending', value: stats.meetingsPending },
  { icon: 'pi pi-times-circle', label: 'Declined', value: stats.meetingsDeclined }
])

const electionStatsList = computed(() => [
  { icon: 'pi pi-check-square', label: 'Votes Cast', value: stats.electionsVoted },
  { icon: 'pi pi-trophy', label: 'Elections Won', value: stats.electionsWon },
  { icon: 'pi pi-bolt', label: 'Active', value: stats.electionsActive },
  { icon: 'pi pi-file-edit', label: 'Positions', value: stats.positionsApplied }
])

const communicationStatsList = computed(() => [
  { icon: 'pi pi-send', label: 'Messages Sent', value: stats.messagesSent },
  { icon: 'pi pi-comments', label: 'Active Chats', value: stats.chatsActive },
  { icon: 'pi pi-user-plus', label: 'Invited', value: stats.groupsInvited },
  { icon: 'pi pi-star', label: 'Favorites', value: 3 }
])

// Activity items
const activityItems = [
  { label: 'Profile Completion', value: 85, color: 'bg-accent' },
  { label: 'Group Participation', value: 75, color: 'bg-primary' },
  { label: 'Voting Activity', value: 60, color: 'bg-green-500' }
]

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
    icon: 'pi pi-calendar-plus',
    class: 'bg-primary/10 text-primary hover:bg-primary/20'
  },
  { 
    id: 'nominate', 
    label: 'Nominate for Election', 
    icon: 'pi pi-vote',
    class: 'bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20'
  },
  { 
    id: 'export-data', 
    label: 'Export Data', 
    icon: 'pi pi-download',
    class: 'border border-secondary/30 text-secondary hover:border-accent hover:text-accent'
  }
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
  console.log('Edit profile clicked')
  // In production, this would open a modal or navigate to edit page
}

const deleteAccount = () => {
  console.log('Delete account clicked')
  // In production, this would open a confirmation modal
}

const handleQuickAction = (id: string) => {
  console.log('Quick action clicked:', id)
  // In production, this would handle each action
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

