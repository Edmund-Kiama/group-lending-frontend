<template>
  <div class="min-h-screen bg-background">
    <!-- Main Container -->
    <div class="max-w-6xl mx-auto">
      <!-- Page Header -->
      <div class="px-6 py-8">
        <h1 class="text-3xl font-bold text-primary">Settings</h1>
        <p class="text-secondary mt-1">Manage your account settings and preferences</p>
      </div>

      <div class="px-6 pb-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Sidebar Navigation -->
        <div class="lg:col-span-1">
          <nav class="bg-surface rounded-xl p-4 shadow-sm border border-secondary/20 sticky top-4">
            <ul class="space-y-2">
              <li v-for="item in navItems" :key="item.id">
                <button
                  @click="activeSection = item.id"
                  class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200"
                  :class="activeSection === item.id 
                    ? 'bg-accent/10 text-accent font-medium' 
                    : 'text-secondary hover:bg-background hover:text-primary'"
                >
                  <i :class="[item.icon, 'text-lg']"></i>
                  <span>{{ item.label }}</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <!-- Settings Content -->
        <div class="lg:col-span-3 space-y-6">
          <!-- Profile Settings -->
          <section v-show="activeSection === 'profile'" class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <i class="pi pi-user text-accent"></i>
              Profile Settings
            </h2>
            
            <div class="flex flex-col md:flex-row gap-6">
              <!-- Avatar Section -->
              <div class="flex flex-col items-center gap-4">
                <div class="relative">
                  <img 
                    :src="profileForm.avatar || currentUser.avatar" 
                    :alt="profileForm.name"
                    class="w-32 h-32 rounded-full border-4 border-secondary/20 shadow-lg bg-surface"
                  />
                  <button 
                    @click="triggerAvatarUpload"
                    class="absolute bottom-0 right-0 w-10 h-10 bg-accent text-primary rounded-full flex items-center justify-center shadow-md hover:bg-accent/90 transition-colors"
                  >
                    <i class="pi pi-camera"></i>
                  </button>
                  <input 
                    ref="avatarInput"
                    type="file" 
                    accept="image/*"
                    class="hidden"
                    @change="handleAvatarChange"
                  />
                </div>
                <p class="text-sm text-secondary">Click to change avatar</p>
              </div>

              <!-- Form Fields -->
              <div class="flex-1 space-y-4">
                <div>
                  <label class="block text-sm font-medium text-primary mb-2">Full Name</label>
                  <input 
                    v-model="profileForm.name"
                    type="text"
                    class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-primary mb-2">Email Address</label>
                  <input 
                    v-model="profileForm.email"
                    type="email"
                    class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-primary mb-2">Role</label>
                  <div class="px-4 py-3 bg-background/50 border border-secondary/30 rounded-lg">
                    <span 
                      class="px-3 py-1 rounded-full text-sm font-medium capitalize"
                      :class="roleBadgeClass"
                    >
                      {{ profileForm.role }}
                    </span>
                  </div>
                </div>
                <button 
                  @click="saveProfile"
                  class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
                >
                  <i class="pi pi-check"></i>
                  Save Changes
                </button>
              </div>
            </div>
          </section>

          <!-- Password & Security -->
          <section v-show="activeSection === 'security'" class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <i class="pi pi-shield text-accent"></i>
              Password & Security
            </h2>
            
            <div class="space-y-6">
              <div class="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div class="flex items-center gap-2 text-green-700 dark:text-green-400">
                  <i class="pi pi-check-circle"></i>
                  <span class="font-medium">Your account is secure</span>
                </div>
              </div>

              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-primary mb-2">Current Password</label>
                  <div class="relative">
                    <input 
                      v-model="securityForm.currentPassword"
                      :type="showCurrentPassword ? 'text' : 'password'"
                      class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors pr-12"
                      placeholder="Enter current password"
                    />
                    <button 
                      @click="showCurrentPassword = !showCurrentPassword"
                      class="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
                    >
                      <i :class="showCurrentPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                    </button>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-primary mb-2">New Password</label>
                  <div class="relative">
                    <input 
                      v-model="securityForm.newPassword"
                      :type="showNewPassword ? 'text' : 'password'"
                      class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors pr-12"
                      placeholder="Enter new password"
                    />
                    <button 
                      @click="showNewPassword = !showNewPassword"
                      class="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
                    >
                      <i :class="showNewPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                    </button>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-primary mb-2">Confirm New Password</label>
                  <div class="relative">
                    <input 
                      v-model="securityForm.confirmPassword"
                      :type="showConfirmPassword ? 'text' : 'password'"
                      class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors pr-12"
                      placeholder="Confirm new password"
                    />
                    <button 
                      @click="showConfirmPassword = !showConfirmPassword"
                      class="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
                    >
                      <i :class="showConfirmPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div class="p-4 bg-background rounded-lg">
                <h4 class="text-sm font-medium text-primary mb-3">Password Requirements</h4>
                <ul class="space-y-2">
                  <li class="flex items-center gap-2 text-sm" :class="passwordValidation.length ? 'text-green-500' : 'text-secondary'">
                    <i :class="passwordValidation.length ? 'pi pi-check' : 'pi pi-circle'"></i>
                    At least 6 characters long
                  </li>
                  <li class="flex items-center gap-2 text-sm" :class="passwordValidation.number ? 'text-green-500' : 'text-secondary'">
                    <i :class="passwordValidation.number ? 'pi pi-check' : 'pi pi-circle'"></i>
                    Contains a number
                  </li>
                  <li class="flex items-center gap-2 text-sm" :class="passwordValidation.match ? 'text-green-500' : 'text-secondary'">
                    <i :class="passwordValidation.match ? 'pi pi-check' : 'pi pi-circle'"></i>
                    Passwords match
                  </li>
                </ul>
              </div>

              <div class="flex gap-3">
                <button 
                  @click="updatePassword"
                  class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
                >
                  <i class="pi pi-lock"></i>
                  Update Password
                </button>
                <button 
                  @click="resetSecurityForm"
                  class="px-6 py-3 bg-background border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </section>

          <!-- Notification Preferences -->
          <section v-show="activeSection === 'notifications'" class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <i class="pi pi-bell text-accent"></i>
              Notification Preferences
            </h2>
            
            <div class="space-y-6">
              <div class="flex items-center justify-between p-4 bg-background rounded-lg">
                <div class="flex items-center gap-3">
                  <i class="pi pi-envelope text-accent text-xl"></i>
                  <div>
                    <p class="font-medium text-primary">Email Notifications</p>
                    <p class="text-sm text-secondary">Receive notifications via email</p>
                  </div>
                </div>
                <button 
                  @click="notificationsForm.emailEnabled = !notificationsForm.emailEnabled"
                  class="relative w-14 h-7 rounded-full transition-colors duration-300"
                  :class="notificationsForm.emailEnabled ? 'bg-accent' : 'bg-secondary/30'"
                >
                  <span 
                    class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
                    :class="notificationsForm.emailEnabled ? 'left-8' : 'left-1'"
                  ></span>
                </button>
              </div>

              <div class="flex items-center justify-between p-4 bg-background rounded-lg">
                <div class="flex items-center gap-3">
                  <i class="pi pi-mobile text-accent text-xl"></i>
                  <div>
                    <p class="font-medium text-primary">Push Notifications</p>
                    <p class="text-sm text-secondary">Receive push notifications in browser</p>
                  </div>
                </div>
                <button 
                  @click="notificationsForm.pushEnabled = !notificationsForm.pushEnabled"
                  class="relative w-14 h-7 rounded-full transition-colors duration-300"
                  :class="notificationsForm.pushEnabled ? 'bg-accent' : 'bg-secondary/30'"
                >
                  <span 
                    class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
                    :class="notificationsForm.pushEnabled ? 'left-8' : 'left-1'"
                  ></span>
                </button>
              </div>

              <hr class="border-secondary/20" />

              <div>
                <h3 class="text-lg font-medium text-primary mb-4">Notification Types</h3>
                <div class="space-y-4">
                  <div v-for="group in notificationGroups" :key="group.label" class="space-y-3">
                    <h4 class="text-sm font-medium text-accent uppercase tracking-wide">{{ group.label }}</h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div 
                        v-for="item in group.items" 
                        :key="item.key"
                        class="flex items-center justify-between p-3 bg-background rounded-lg"
                      >
                        <div class="flex items-center gap-2">
                          <i :class="item.icon" class="text-secondary"></i>
                          <span class="text-sm text-primary">{{ item.label }}</span>
                        </div>
                        <button 
                          @click="toggleNotification(item.key)"
                          class="relative w-12 h-6 rounded-full transition-colors duration-300"
                          :class="notificationsForm.types[item.key] ? 'bg-accent' : 'bg-secondary/30'"
                        >
                          <span 
                            class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
                            :class="notificationsForm.types[item.key] ? 'left-6' : 'left-0.5'"
                          ></span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex gap-3">
                <button 
                  @click="saveNotifications"
                  class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
                >
                  <i class="pi pi-check"></i>
                  Save Preferences
                </button>
                <button 
                  @click="enableAllNotifications"
                  class="px-6 py-3 bg-background border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors"
                >
                  Enable All
                </button>
              </div>
            </div>
          </section>

          <!-- Privacy Settings -->
          <section v-show="activeSection === 'privacy'" class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <i class="pi pi-eye text-accent"></i>
              Privacy Settings
            </h2>
            
            <div class="space-y-6">
              <div class="flex items-center justify-between p-4 bg-background rounded-lg">
                <div class="flex items-center gap-3">
                  <i class="pi pi-globe text-accent text-xl"></i>
                  <div>
                    <p class="font-medium text-primary">Profile Visibility</p>
                    <p class="text-sm text-secondary">Allow others to find your profile</p>
                  </div>
                </div>
                <select 
                  v-model="privacyForm.profileVisibility"
                  class="px-4 py-2 bg-surface border border-secondary/30 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
                >
                  <option value="public">Public</option>
                  <option value="members">Members Only</option>
                  <option value="private">Private</option>
                </select>
              </div>

              <div class="flex items-center justify-between p-4 bg-background rounded-lg">
                <div class="flex items-center gap-3">
                  <i class="pi pi-circle text-accent text-xl"></i>
                  <div>
                    <p class="font-medium text-primary">Show Online Status</p>
                    <p class="text-sm text-secondary">Let others see when you're online</p>
                  </div>
                </div>
                <button 
                  @click="privacyForm.showOnlineStatus = !privacyForm.showOnlineStatus"
                  class="relative w-14 h-7 rounded-full transition-colors duration-300"
                  :class="privacyForm.showOnlineStatus ? 'bg-accent' : 'bg-secondary/30'"
                >
                  <span 
                    class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
                    :class="privacyForm.showOnlineStatus ? 'left-8' : 'left-1'"
                  ></span>
                </button>
              </div>

              <div class="flex items-center justify-between p-4 bg-background rounded-lg">
                <div class="flex items-center gap-3">
                  <i class="pi pi-users text-accent text-xl"></i>
                  <div>
                    <p class="font-medium text-primary">Allow Friend Requests</p>
                    <p class="text-sm text-secondary">Let others send you group invites</p>
                  </div>
                </div>
                <button 
                  @click="privacyForm.allowFriendRequests = !privacyForm.allowFriendRequests"
                  class="relative w-14 h-7 rounded-full transition-colors duration-300"
                  :class="privacyForm.allowFriendRequests ? 'bg-accent' : 'bg-secondary/30'"
                >
                  <span 
                    class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
                    :class="privacyForm.allowFriendRequests ? 'left-8' : 'left-1'"
                  ></span>
                </button>
              </div>

              <div class="flex items-center justify-between p-4 bg-background rounded-lg">
                <div class="flex items-center gap-3">
                  <i class="pi pi-chart-line text-accent text-xl"></i>
                  <div>
                    <p class="font-medium text-primary">Show Activity Status</p>
                    <p class="text-sm text-secondary">Display your recent activity</p>
                  </div>
                </div>
                <button 
                  @click="privacyForm.showActivityStatus = !privacyForm.showActivityStatus"
                  class="relative w-14 h-7 rounded-full transition-colors duration-300"
                  :class="privacyForm.showActivityStatus ? 'bg-accent' : 'bg-secondary/30'"
                >
                  <span 
                    class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
                    :class="privacyForm.showActivityStatus ? 'left-8' : 'left-1'"
                  ></span>
                </button>
              </div>

              <div class="flex gap-3">
                <button 
                  @click="savePrivacy"
                  class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
                >
                  <i class="pi pi-check"></i>
                  Save Privacy Settings
                </button>
              </div>
            </div>
          </section>

          <!-- Theme Preferences -->
          <section v-show="activeSection === 'theme'" class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
            <h2 class="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
              <i class="pi pi-palette text-accent"></i>
              Theme Preferences
            </h2>
            
            <div class="space-y-6">
              <div class="flex items-center justify-between p-4 bg-background rounded-lg">
                <div class="flex items-center gap-3">
                  <i :class="themeStore.isDark ? 'pi pi-sun' : 'pi pi-moon'" class="text-accent text-xl"></i>
                  <div>
                    <p class="font-medium text-primary">{{ themeStore.isDark ? 'Light Mode' : 'Dark Mode' }}</p>
                    <p class="text-sm text-secondary">Switch between light and dark themes</p>
                  </div>
                </div>
                <button 
                  @click="toggleTheme"
                  class="px-6 py-3 bg-accent/10 text-accent rounded-lg font-medium hover:bg-accent/20 transition-colors flex items-center gap-2"
                >
                  <i :class="themeStore.isDark ? 'pi pi-sun' : 'pi pi-moon'"></i>
                  Switch to {{ themeStore.isDark ? 'Light' : 'Dark' }}
                </button>
              </div>

              <div class="p-4 bg-background rounded-lg">
                <h4 class="text-sm font-medium text-primary mb-4">Accent Color</h4>
                <div class="flex gap-3">
                  <button 
                    v-for="color in accentColors" 
                    :key="color.value"
                    @click="selectAccentColor(color.value)"
                    class="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                    :class="selectedAccentColor === color.value ? 'ring-2 ring-offset-2 ring-primary' : ''"
                    :style="{ backgroundColor: color.hex }"
                  >
                    <i v-if="selectedAccentColor === color.value" class="pi pi-check text-white text-sm"></i>
                  </button>
                </div>
              </div>

              <div class="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div class="flex items-center gap-2 text-green-700 dark:text-green-400">
                  <i class="pi pi-info-circle"></i>
                  <span class="text-sm">Theme settings are saved automatically and will persist across sessions.</span>
                </div>
              </div>
            </div>
          </section>

          <!-- Danger Zone -->
          <section v-show="activeSection === 'danger'" class="bg-surface rounded-xl p-6 shadow-sm border border-destructive/20">
            <h2 class="text-xl font-semibold text-destructive/80 mb-6 flex items-center gap-2">
              <i class="pi pi-exclamation-triangle"></i>
              Danger Zone
            </h2>
            
            <div class="space-y-6">
              <div class="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <h4 class="font-medium text-red-700 dark:text-red-400 mb-2">Delete Account</h4>
                <p class="text-sm text-red-600 dark:text-red-300">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
              </div>

              <div class="flex items-center justify-between p-4 bg-background rounded-lg">
                <div>
                  <p class="font-medium text-primary">Delete my account</p>
                  <p class="text-sm text-secondary">This will permanently remove all your data</p>
                </div>
                <button 
                  @click="showDeleteModal = true"
                  class="px-6 py-3 border border-destructive text-destructive/80 rounded-lg font-medium hover:bg-destructive hover:text-white transition-colors flex items-center gap-2"
                >
                  <i class="pi pi-trash"></i>
                  Delete Account
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- Delete Account Modal -->
    <div v-if="showDeleteModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-surface rounded-xl p-6 max-w-md w-full mx-4 shadow-xl border border-destructive/20">
        <div class="flex items-center gap-3 text-destructive mb-4">
          <i class="pi pi-exclamation-triangle text-2xl"></i>
          <h3 class="text-xl font-semibold">Delete Account?</h3>
        </div>
        <p class="text-secondary mb-6">
          This action is permanent and cannot be undone. All your groups, messages, and data will be permanently deleted.
        </p>
        <div class="space-y-3">
          <div>
            <label class="block text-sm font-medium text-primary mb-2">Type "DELETE" to confirm</label>
            <input 
              v-model="deleteConfirmation"
              type="text"
              class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-destructive/50 focus:border-destructive"
              placeholder="DELETE"
            />
          </div>
        </div>
        <div class="flex gap-3 mt-6">
          <button 
            @click="showDeleteModal = false; deleteConfirmation = ''"
            class="flex-1 px-6 py-3 bg-background border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors"
          >
            Cancel
          </button>
          <button 
            @click="deleteAccount"
            :disabled="deleteConfirmation !== 'DELETE'"
            class="flex-1 px-6 py-3 bg-destructive text-white rounded-lg font-medium hover:bg-destructive/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <div 
      v-if="toast.show" 
      class="fixed bottom-6 right-6 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300"
      :class="toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
    >
      <i :class="toast.type === 'success' ? 'pi pi-check-circle' : 'pi pi-times-circle'"></i>
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { currentUser } from '../../../lib/mockData'
import type { User, CurrentUser } from '../../../lib/typings/index.typings'
import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Avatar input ref
const avatarInput = ref<HTMLInputElement | null>(null)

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

// Password visibility toggles
const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

// Password validation
const passwordValidation = computed(() => ({
  length: securityForm.newPassword.length >= 6,
  number: /\d/.test(securityForm.newPassword),
  match: securityForm.newPassword === securityForm.confirmPassword && securityForm.newPassword.length > 0
}))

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
  profileVisibility: 'public',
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

// Role badge class
const roleBadgeClass = computed(() => {
  switch (user.value.role) {
    case 'admin': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
    default: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  }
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

// Avatar upload handlers
const triggerAvatarUpload = () => {
  avatarInput.value?.click()
}

const handleAvatarChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      profileForm.avatar = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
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
  if (!passwordValidation.value.length || !passwordValidation.value.number || !passwordValidation.value.match) {
    showToast('Please fix validation errors before submitting', 'error')
    return
  }
  console.log('Updating password:', securityForm)
  showToast('Password updated successfully!')
  resetSecurityForm()
}

// Notification actions
const toggleNotification = (key: string) => {
  notificationsForm.types[key] = !notificationsForm.types[key]
}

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

/* Toast animation */
.fixed.bottom-6.right-6 {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Modal animation */
.fixed.inset-0 {
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>

