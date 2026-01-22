<template>
  <div class="min-h-screen bg-background">
    <!-- Main Container -->
    <div class="mx-auto">
      <!-- Page Header -->
      <SettingsHeader />

      <div class="px-6 pb-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Sidebar Navigation -->
        <div class="lg:col-span-1">
          <SettingsNav
            :active-section="activeSection"
            :nav-items="navItems"
            @update:activeSection="activeSection = $event"
          />
        </div>

        <!-- Settings Content -->
        <div class="lg:col-span-3 space-y-6">
          <!-- Profile Settings -->
          <ProfileSettings
            v-show="activeSection === 'profile'"
            :user="user"
            :model-value="profileForm"
            @update:modelValue="Object.assign(profileForm, $event)"
            @save="saveProfile"
          />

          <!-- Password & Security -->
          <SecuritySettings
            v-show="activeSection === 'security'"
            :model-value="securityForm"
            @update:modelValue="Object.assign(securityForm, $event)"
            @updatePassword="updatePassword"
            @reset="resetSecurityForm"
          />

          <!-- Notification Preferences -->
          <NotificationPreferences
            v-show="activeSection === 'notifications'"
            :model-value="notificationsForm"
            :notification-groups="notificationGroups"
            @update:modelValue="Object.assign(notificationsForm, $event)"
            @save="saveNotifications"
            @enableAll="enableAllNotifications"
          />

          <!-- Privacy Settings -->
          <PrivacySettings
            v-show="activeSection === 'privacy'"
            :model-value="privacyForm"
            @update:modelValue="Object.assign(privacyForm, $event)"
            @save="savePrivacy"
          />

          <!-- Theme Preferences -->
          <ThemeSettings
            v-show="activeSection === 'theme'"
            :is-dark="themeStore.isDark"
            :selected-color="selectedAccentColor"
            @toggleTheme="toggleTheme"
            @selectColor="selectAccentColor"
          />

          <!-- Danger Zone -->
          <DangerZoneSettings
            v-show="activeSection === 'danger'"
            @openDeleteModal="showDeleteModal = true"
          />
        </div>
      </div>
    </div>

    <!-- Delete Account Modal -->
    <DeleteAccountModal
      :show="showDeleteModal"
      :confirmation="deleteConfirmation"
      @update:confirmation="deleteConfirmation = $event"
      @cancel="showDeleteModal = false; deleteConfirmation = ''"
      @confirm="deleteAccount"
    />

    <!-- Toast Notification -->
    <SettingsNotificationToast
      :show="toast.show"
      :message="toast.message"
      :type="toast.type"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { currentUser } from '../../../lib/mockData'
import type { User } from '../../../lib/typings/index.typings'
import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'

// Import components
import SettingsHeader from './_components/SettingsHeader.vue'
import SettingsNav from './_components/SettingsNav.vue'
import ProfileSettings from './_components/ProfileSettings.vue'
import SecuritySettings from './_components/SecuritySettings.vue'
import NotificationPreferences from './_components/NotificationPreferences.vue'
import PrivacySettings from './_components/PrivacySettings.vue'
import ThemeSettings from './_components/ThemeSettings.vue'
import DangerZoneSettings from './_components/DangerZoneSettings.vue'
import DeleteAccountModal from './_components/DeleteAccountModal.vue'
import SettingsNotificationToast from './_components/NotificationToast.vue'

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Active navigation section
const activeSection = ref('profile')

// Navigation items
const navItems = [
  { id: 'profile', label: 'Profile', icon: 'pi pi-user' },
  { id: 'security', label: 'Password & Security', icon: 'pi pi-shield' },
  { id: 'notifications', label: 'Notifications', icon: 'pi pi-bell' },
  { id: 'privacy', label: 'Privacy', icon: 'pi pi-eye' },
  { id: 'theme', label: 'Theme', icon: 'pi pi-palette' },
  { id: 'danger', label: 'Danger Zone', icon: 'pi pi-exclamation-triangle' },
]

// Current user
const user = computed<User>(() => currentUser as User)

// Profile form
const profileForm = reactive({
  name: user.value.name,
  email: user.value.email,
  avatar: user.value.avatar,
  role: user.value.role
})

// Security form
const securityForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

// Notification preferences
const notificationsForm = reactive({
  emailEnabled: true,
  pushEnabled: true,
  types: {
    GROUP_CREATED: true,
    GROUP_MEMBER_ADDED: true,
    GROUP_INVITE_CREATED: true,
    GROUP_INVITE_DECLINED: true,
    GROUP_INVITE_ACCEPTED: true,
    GROUP_MEETING_CREATED: true,
    GROUP_MEETING_INVITATION: true,
    GROUP_MEETING_ACCEPTED: true,
    GROUP_MEETING_DECLINED: true,
    POSITION_CREATED: true,
    POSITION_DELETED: false,
    ELECTION_CREATED: true,
    ELECTION_DELETED: false,
    CANDIDATE_NOMINATED: true,
    USER_CREATION: false,
    ADMIN_CREATION: false
  }
})

// Notification groups (based on backend notification.model.js)
const notificationGroups = [
  {
    label: 'Group Notifications',
    items: [
      { key: 'GROUP_CREATED', label: 'Group Created', icon: 'pi pi-users' },
      { key: 'GROUP_MEMBER_ADDED', label: 'Member Added', icon: 'pi pi-user-plus' },
      { key: 'GROUP_INVITE_CREATED', label: 'Invite Created', icon: 'pi pi-send' },
      { key: 'GROUP_INVITE_DECLINED', label: 'Invite Declined', icon: 'pi pi-times' },
      { key: 'GROUP_INVITE_ACCEPTED', label: 'Invite Accepted', icon: 'pi pi-check' }
    ]
  },
  {
    label: 'Meeting Notifications',
    items: [
      { key: 'GROUP_MEETING_CREATED', label: 'Meeting Created', icon: 'pi pi-calendar-plus' },
      { key: 'GROUP_MEETING_INVITATION', label: 'Meeting Invitation', icon: 'pi pi-calendar' },
      { key: 'GROUP_MEETING_ACCEPTED', label: 'Meeting Accepted', icon: 'pi pi-check-circle' },
      { key: 'GROUP_MEETING_DECLINED', label: 'Meeting Declined', icon: 'pi pi-times-circle' }
    ]
  },
  {
    label: 'Election Notifications',
    items: [
      { key: 'POSITION_CREATED', label: 'Position Created', icon: 'pi pi-bookmark' },
      { key: 'POSITION_DELETED', label: 'Position Deleted', icon: 'pi pi-bookmark-fill' },
      { key: 'ELECTION_CREATED', label: 'Election Created', icon: 'pi pi-vote' },
      { key: 'ELECTION_DELETED', label: 'Election Deleted', icon: 'pi pi-vote' },
      { key: 'CANDIDATE_NOMINATED', label: 'Candidate Nominated', icon: 'pi pi-star' }
    ]
  },
  {
    label: 'System Notifications',
    items: [
      { key: 'USER_CREATION', label: 'User Creation', icon: 'pi pi-user' },
      { key: 'ADMIN_CREATION', label: 'Admin Creation', icon: 'pi pi-shield' }
    ]
  }
]

// Privacy form
const privacyForm = reactive({
  profileVisibility: 'public' as 'public' | 'members' | 'private',
  showOnlineStatus: true,
  allowFriendRequests: true,
  showActivityStatus: false
})

// Accent colors
const accentColors = [
  { value: 'purple', hex: '#7c3aed' },
  { value: 'blue', hex: '#2563eb' },
  { value: 'green', hex: '#059669' },
  { value: 'orange', hex: '#ea580c' },
  { value: 'red', hex: '#dc2626' },
  { value: 'pink', hex: '#db2777' }
]

const selectedAccentColor = ref('purple')

// Delete modal
const showDeleteModal = ref(false)
const deleteConfirmation = ref('')

// Toast
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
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

// Profile actions
const saveProfile = () => {
  // In production, this would call the API
  console.log('Saving profile:', profileForm)
  showToast('Profile updated successfully!')
}

const resetSecurityForm = () => {
  securityForm.currentPassword = ''
  securityForm.newPassword = ''
  securityForm.confirmPassword = ''
}

// Password actions
const updatePassword = () => {
  const validation = {
    length: securityForm.newPassword.length >= 6,
    number: /\d/.test(securityForm.newPassword),
    match: securityForm.newPassword === securityForm.confirmPassword && securityForm.newPassword.length > 0
  }
  
  if (!validation.length || !validation.number || !validation.match) {
    showToast('Please fix validation errors before submitting', 'error')
    return
  }
  console.log('Updating password:', securityForm)
  showToast('Password updated successfully!')
  resetSecurityForm()
}

// Notification actions
const enableAllNotifications = () => {
  Object.keys(notificationsForm.types).forEach(key => {
    notificationsForm.types[key] = true
  })
  showToast('All notifications enabled!')
}

const saveNotifications = () => {
  console.log('Saving notifications:', notificationsForm)
  showToast('Notification preferences saved!')
}

// Privacy actions
const savePrivacy = () => {
  console.log('Saving privacy:', privacyForm)
  showToast('Privacy settings saved!')
}

// Theme actions
const toggleTheme = () => {
  themeStore.toggleTheme()
}

const selectAccentColor = (color: string) => {
  selectedAccentColor.value = color
  // In production, this would update the theme store
  console.log('Selected accent color:', color)
}

// Delete account
const deleteAccount = () => {
  if (deleteConfirmation.value !== 'DELETE') {
    showToast('Please type "DELETE" to confirm', 'error')
    return
  }
  console.log('Deleting account...')
  authStore.logout()
  router.push('/login')
  showToast('Account deleted successfully', 'success')
}

// Watch for role changes
watch(() => user.value.role, (newRole) => {
  profileForm.role = newRole
})
</script>

<style scoped>
/* Smooth animations */
* {
  transition-property: background-color, border-color, color;
  transition-duration: 150ms;
  transition-timing-function: ease-in-out;
}

/* Toggle switch animation */
button[type="button"] {
  cursor: pointer;
}

button[type="button"]:focus {
  outline: none;
}
</style>

