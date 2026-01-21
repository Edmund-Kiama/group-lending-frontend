
<template>
  <div class="min-h-screen bg-background">
    <!-- Main Container -->
    <div class="max-w-6xl mx-auto">
      <!-- Profile Header -->
      <div class="relative">
        <!-- Cover Banner -->
        <div class="h-56 bg-gradient-to-r from-primary via-accent to-secondary"></div>
        
        <!-- Profile Info -->
        <div class="px-6 pb-6">
          <div class="flex flex-col md:flex-row items-start md:items-end -mt-20 md:-mt-16 gap-4">
            <!-- Avatar -->
            <div class="relative">
              <img 
                :src="user.avatar" 
                :alt="user.name"
                class="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-surface shadow-lg bg-surface cursor-pointer"
              />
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
                <div class="flex items-center gap-2 mt-2">
                  <span 
                    class="px-3 py-1 rounded-full text-sm font-medium cursor-pointer"
                    :class="roleBadgeClass"
                  >
                    {{ user.role }}
                  </span>
                  <span 
                    class="flex items-center gap-1 text-sm cursor-pointer"
                    :class="statusTextClass"
                  >
                    <span class="w-2.5 h-2.5 rounded-full" :class="statusClass"></span>
                    {{ user.status }}
                  </span>
                </div>
              </div>
              
              <!-- Action Buttons -->
              <div class="flex items-center gap-3">
                <!-- Notifications Button -->
                <button 
                  @click="goToNotifications"
                  class="p-3 bg-background border border-secondary/20 hover:border-accent/40 rounded-lg text-primary hover:text-accent transition-colors cursor-pointer shadow-sm relative"
                  title="Notifications"
                >
                  <i class="pi pi-bell text-xl"></i>
                  <span v-if="stats.unreadNotifications > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {{ stats.unreadNotifications > 9 ? '9+' : stats.unreadNotifications }}
                  </span>
                </button>
                
                <!-- Theme Toggle Button -->
                <button 
                  @click="toggleTheme"
                  class="p-3 bg-background border border-secondary/20 hover:border-accent/40 rounded-lg text-primary hover:text-accent transition-colors cursor-pointer shadow-sm"
                  :title="themeStore.isDark ? 'Switch to light mode' : 'Switch to dark mode'"
                >
                  <i :class="themeStore.isDark ? 'pi pi-sun' : 'pi pi-moon'" class="text-xl"></i>
                </button>
                
                <!-- Settings Button -->
                <button 
                  @click="goToSettings"
                  class="p-3 bg-background border border-secondary/20 hover:border-accent/40 rounded-lg text-primary hover:text-accent transition-colors cursor-pointer shadow-sm"
                  title="Settings"
                >
                  <i class="pi pi-cog text-xl"></i>
                </button>
                
                <!-- Edit Profile Button -->
                <button 
                  @click="editProfile"
                  class="px-6 py-3 bg-accent text-primary cursor-pointer rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2 shadow-md"
                >
                  <i class="pi pi-pencil"></i>
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-6">
          <!-- About Section -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-user text-accent"></i>
              About
            </h2>
            <p class="text-secondary leading-relaxed">
              Welcome to your profile! This is where you can view and manage your account information.
              Stay connected with your groups, participate in elections, and engage with your community.
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                <i class="pi pi-calendar mr-1"></i>
                Member since {{ formatDate(user.createdAt) }}
              </span>
              <span class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                <i class="pi pi-check-circle mr-1"></i>
                Verified Account
              </span>
            </div>
          </div>

          <!-- User Information -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-file-edit text-accent"></i>
              Account Information
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="flex items-center justify-between p-3 bg-background rounded-lg">
                <span class="text-secondary flex items-center gap-2">
                  <i class="pi pi-user"></i>
                  Full Name
                </span>
                <span class="font-medium text-primary">{{ user.name }}</span>
              </div>
              <div class="flex items-center justify-between p-3 bg-background rounded-lg">
                <span class="text-secondary flex items-center gap-2">
                  <i class="pi pi-envelope"></i>
                  Email Address
                </span>
                <span class="font-medium text-primary">{{ user.email }}</span>
              </div>
              <div class="flex items-center justify-between p-3 bg-background rounded-lg">
                <span class="text-secondary flex items-center gap-2">
                  <i class="pi pi-shield"></i>
                  Role
                </span>
                <span 
                  class="px-3 py-1 rounded-full text-sm font-medium"
                  :class="roleBadgeClass"
                >
                  {{ user.role }}
                </span>
              </div>
              <div class="flex items-center justify-between p-3 bg-background rounded-lg">
                <span class="text-secondary flex items-center gap-2">
                  <i class="pi pi-clock"></i>
                  Last Active
                </span>
                <span class="font-medium text-primary">Just now</span>
              </div>
            </div>
          </div>

          <!-- Group Statistics -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-users text-accent"></i>
              Group Statistics
            </h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <template v-for="stat in groupStatsList" :key="stat.label">
                <div class="p-4 bg-background rounded-lg hover:bg-secondary/10 transition-colors cursor-pointer text-center">
                  <i :class="[stat.icon, 'text-2xl mb-2 text-accent']"></i>
                  <p class="text-2xl font-bold text-primary">{{ stat.value }}</p>
                  <p class="text-sm text-secondary">{{ stat.label }}</p>
                </div>
              </template>
            </div>
          </div>

          <!-- Meeting Statistics -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-calendar text-accent"></i>
              Meeting Statistics
            </h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <template v-for="stat in meetingStatsList" :key="stat.label">
                <div class="p-4 bg-background rounded-lg hover:bg-secondary/10 transition-colors cursor-pointer text-center">
                  <i :class="[stat.icon, 'text-2xl mb-2 text-accent']"></i>
                  <p class="text-2xl font-bold text-primary">{{ stat.value }}</p>
                  <p class="text-sm text-secondary">{{ stat.label }}</p>
                </div>
              </template>
            </div>
          </div>

          <!-- Election & Voting Statistics -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-check-square text-accent"></i>
              Elections & Voting
            </h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <template v-for="stat in electionStatsList" :key="stat.label">
                <div class="p-4 bg-background rounded-lg hover:bg-secondary/10 transition-colors cursor-pointer text-center">
                  <i :class="[stat.icon, 'text-2xl mb-2 text-accent']"></i>
                  <p class="text-2xl font-bold text-primary">{{ stat.value }}</p>
                  <p class="text-sm text-secondary">{{ stat.label }}</p>
                </div>
              </template>
            </div>
          </div>

          <!-- Communication Statistics -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-comments text-accent"></i>
              Communication
            </h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <template v-for="stat in communicationStatsList" :key="stat.label">
                <div class="p-4 bg-background rounded-lg hover:bg-secondary/10 transition-colors cursor-pointer text-center">
                  <i :class="[stat.icon, 'text-2xl mb-2 text-accent']"></i>
                  <p class="text-2xl font-bold text-primary">{{ stat.value }}</p>
                  <p class="text-sm text-secondary">{{ stat.label }}</p>
                </div>
              </template>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="sticky top-0 self-start mt-6 max-h-[calc(100vh-3rem)] overflow-y-auto pb-6">
          <!-- Notification Summary -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-bell text-accent"></i>
              Notifications
            </h2>
            <div class="space-y-3">
              <div class="flex items-center justify-between p-3 bg-background rounded-lg">
                <span class="text-secondary flex items-center gap-2">
                  <i class="pi pi-envelope"></i>
                  Total
                </span>
                <span class="font-bold text-primary">{{ stats.totalNotifications }}</span>
              </div>
              <div class="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <span class="text-red-600 dark:text-red-400 flex items-center gap-2">
                  <i class="pi pi-circle-fill text-xs"></i>
                  Unread
                </span>
                <span class="font-bold text-red-600 dark:text-red-400">{{ stats.unreadNotifications }}</span>
              </div>
              <div class="flex items-center justify-between p-3 bg-background rounded-lg">
                <span class="text-secondary flex items-center gap-2">
                  <i class="pi pi-check"></i>
                  Read
                </span>
                <span class="font-bold text-primary">{{ stats.readNotifications }}</span>
              </div>
            </div>
            <button 
              @click="goToNotifications"
              class="w-full mt-4 px-4 py-2 bg-accent/10 text-accent rounded-lg font-medium hover:bg-accent/20 transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <i class="pi pi-arrow-right"></i>
              View All
            </button>
          </div>

          <!-- Invite Statistics -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-user-plus text-accent"></i>
              Invites
            </h2>
            <div class="space-y-3">
              <div class="flex items-center justify-between p-3 bg-background rounded-lg">
                <span class="text-secondary flex items-center gap-2">
                  <i class="pi pi-send"></i>
                  Sent
                </span>
                <span class="font-bold text-primary">{{ stats.invitesSent }}</span>
              </div>
              <div class="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span class="text-green-600 dark:text-green-400 flex items-center gap-2">
                  <i class="pi pi-check-circle"></i>
                  Accepted
                </span>
                <span class="font-bold text-green-600 dark:text-green-400">{{ stats.invitesAccepted }}</span>
              </div>
              <div class="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <span class="text-red-600 dark:text-red-400 flex items-center gap-2">
                  <i class="pi pi-times-circle"></i>
                  Declined
                </span>
                <span class="font-bold text-red-600 dark:text-red-400">{{ stats.invitesDeclined }}</span>
              </div>
              <div class="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <span class="text-yellow-600 dark:text-yellow-400 flex items-center gap-2">
                  <i class="pi pi-clock"></i>
                  Pending
                </span>
                <span class="font-bold text-yellow-600 dark:text-yellow-400">{{ stats.invitesPending }}</span>
              </div>
            </div>
          </div>

          <!-- Activity Summary -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-chart-line text-accent"></i>
              Activity Summary
            </h2>
            <div class="space-y-4">
              <div>
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-secondary">Profile Completion</span>
                  <span class="text-primary font-medium">85%</span>
                </div>
                <div class="w-full h-2 bg-background rounded-full overflow-hidden">
                  <div class="h-full bg-accent rounded-full" style="width: 85%"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-secondary">Group Participation</span>
                  <span class="text-primary font-medium">75%</span>
                </div>
                <div class="w-full h-2 bg-background rounded-full overflow-hidden">
                  <div class="h-full bg-primary rounded-full" style="width: 75%"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-secondary">Voting Activity</span>
                  <span class="text-primary font-medium">60%</span>
                </div>
                <div class="w-full h-2 bg-background rounded-full overflow-hidden">
                  <div class="h-full bg-green-500 rounded-full" style="width: 60%"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
              <i class="pi pi-bolt text-accent"></i>
              Quick Actions
            </h2>
            <div class="space-y-3">
              <button class="w-full px-4 py-3 bg-accent/10 text-accent rounded-lg font-medium hover:bg-accent/20 transition-colors cursor-pointer flex items-center justify-center gap-2">
                <i class="pi pi-users"></i>
                Create Group
              </button>
              <button class="w-full px-4 py-3 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary/20 transition-colors cursor-pointer flex items-center justify-center gap-2">
                <i class="pi pi-calendar-plus"></i>
                Schedule Meeting
              </button>
              <button class="w-full px-4 py-3 bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg font-medium hover:bg-green-500/20 transition-colors cursor-pointer flex items-center justify-center gap-2">
                <i class="pi pi-vote"></i>
                Nominate for Election
              </button>
              <button class="w-full px-4 py-3 border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors cursor-pointer flex items-center justify-center gap-2">
                <i class="pi pi-download"></i>
                Export Data
              </button>
            </div>
          </div>

          <!-- Logout Button -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-orange-500/20">
            <button 
              @click="logout"
              class="w-full px-4 py-3 border border-orange-500 text-orange-500 rounded-lg font-medium hover:bg-orange-500 hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <i class="pi pi-sign-out"></i>
              Logout
            </button>
          </div>

          <!-- Danger Zone -->
          <div class="bg-surface rounded-xl p-6 shadow-sm border border-destructive/20">
            <h2 class="text-lg font-semibold text-destructive/80 mb-4 flex items-center gap-2">
              <i class="pi pi-exclamation-triangle"></i>
              Danger Zone
            </h2>
            <button class="w-full px-4 py-3 border border-destructive text-destructive/80 rounded-lg font-medium hover:bg-destructive hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2">
              <i class="pi pi-trash"></i>
              Delete Account
            </button>
          </div>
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

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Use mock user data (in production, this would come from a store/API)
const user = computed<User>(() => currentUser as User)

// Computed status classes
const statusClass = computed(() => {
  switch (user.value.status) {
    case 'online': return 'bg-green-500'
    case 'away': return 'bg-yellow-500'
    case 'offline': return 'bg-gray-400'
    default: return 'bg-gray-400'
  }
})

const statusTextClass = computed(() => {
  switch (user.value.status) {
    case 'online': return 'text-green-500'
    case 'away': return 'text-yellow-500'
    case 'offline': return 'text-gray-400'
    default: return 'text-gray-400'
  }
})

const roleBadgeClass = computed(() => {
  switch (user.value.role) {
    case 'admin': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
    default: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  }
})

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

// Group Statistics List
const groupStatsList = computed(() => [
  { icon: 'pi pi-users', label: 'Groups Joined', value: stats.groupsJoined },
  { icon: 'pi pi-plus-circle', label: 'Groups Created', value: stats.groupsCreated },
  { icon: 'pi pi-shield', label: 'Admin Of', value: stats.groupsAdminOf },
  { icon: 'pi pi-eye', label: 'Moderator Of', value: stats.groupsModeratorOf }
])

// Meeting Statistics List
const meetingStatsList = computed(() => [
  { icon: 'pi pi-calendar-plus', label: 'Hosted', value: stats.meetingsHosted },
  { icon: 'pi pi-check-circle', label: 'Attended', value: stats.meetingsAttended },
  { icon: 'pi pi-clock', label: 'Pending', value: stats.meetingsPending },
  { icon: 'pi pi-times-circle', label: 'Declined', value: stats.meetingsDeclined }
])

// Election & Voting Statistics List
const electionStatsList = computed(() => [
  { icon: 'pi pi-check-square', label: 'Votes Cast', value: stats.electionsVoted },
  { icon: 'pi pi-trophy', label: 'Elections Won', value: stats.electionsWon },
  { icon: 'pi pi-bolt', label: 'Active', value: stats.electionsActive },
  { icon: 'pi pi-file-edit', label: 'Positions', value: stats.positionsApplied }
])

// Communication Statistics List
const communicationStatsList = computed(() => [
  { icon: 'pi pi-send', label: 'Messages Sent', value: stats.messagesSent },
  { icon: 'pi pi-comments', label: 'Active Chats', value: stats.chatsActive },
  { icon: 'pi pi-user-plus', label: 'Invited', value: stats.groupsInvited },
  { icon: 'pi pi-star', label: 'Favorites', value: 3 }
])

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

// Toggle theme
const toggleTheme = () => {
  themeStore.toggleTheme()
}

// Navigate to notifications
const goToNotifications = () => {
  router.push('/notifications')
}

// Navigate to settings
const goToSettings = () => {
  router.push('/profile/settings')
}

// Logout handler
const logout = () => {
  authStore.logout()
  router.push('/login')
}

// Edit profile handler
const editProfile = () => {
  console.log('Edit profile clicked')
  // In production, this would open a modal or navigate to edit page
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

