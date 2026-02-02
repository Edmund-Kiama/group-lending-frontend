<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl animate-modal-in flex flex-col">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-secondary/20 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <i class="pi pi-user-edit text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Edit Profile</h2>
              <p class="text-sm text-secondary">Update your profile information</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-surface hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Toast Notification -->
        <Transition name="toast">
          <div 
            v-if="toast.show" 
            class="mx-6 mt-4 px-4 py-3 rounded-lg flex items-center gap-3"
            :class="toast.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'"
          >
            <i :class="toast.type === 'success' ? 'pi pi-check-circle' : 'pi pi-times-circle'"></i>
            <span>{{ toast.message }}</span>
          </div>
        </Transition>

        <!-- Content -->
        <div class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
          <!-- Avatar Upload -->
          <div class="flex flex-col items-center">
            <div class="relative">
              <Avatar
                v-if="avatarPreview || userAvatar"
                :avatar="avatarPreview || userAvatar"
                :alt="form.name"
                :size="'xl'"
                class="rounded-full ring-2 ring-accent/30"
              ></Avatar>
              <img
                v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=random`" 
                :alt="form.name"
                class="w-20 h-20 rounded-full object-cover border-2 ring-2 ring-accent/30"
              />
              <label 
                for="avatar-upload"
                class="absolute bottom-0 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center cursor-pointer hover:bg-accent/90 transition-colors shadow-lg"
              >
                <i class="pi pi-camera text-primary text-xs"></i>
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleAvatarChange"
              />
            </div>
            <p class="text-xs text-secondary mt-2">Click to change avatar</p>
          </div>

          <!-- Name Field -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Full Name <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Enter your full name"
              class="w-full px-4 py-2.5 bg-surface border border-secondary/30 rounded-xl text-primary placeholder-secondary/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              :disabled="isLoading"
              required
            />
          </div>

          <!-- Bio Field -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Bio
            </label>
            <textarea
              v-model="form.bio"
              placeholder="Tell us about yourself..."
              rows="3"
              class="w-full px-4 py-2.5 bg-surface border border-secondary/30 rounded-xl text-primary placeholder-secondary/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
              :disabled="isLoading"
            ></textarea>
            <p class="text-xs text-secondary mt-1">{{ form.bio?.length || 0 }}/200 characters</p>
          </div>

          <!-- Phone Field -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Phone Number
            </label>
            <input
              v-model="form.phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              class="w-full px-4 py-2.5 bg-surface border border-secondary/30 rounded-xl text-primary placeholder-secondary/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              :disabled="isLoading"
            />
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            :disabled="isLoading"
            class="px-5 py-2.5 bg-surface border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Close
          </button>
          <button
            @click="handleSubmit"
            :disabled="!isFormValid || isLoading"
            class="px-5 py-2.5 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="isLoading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-check"></i>
              Save Changes
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import type { User } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  user: User | null
  isLoading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false,
  user: null
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: EditProfileFormData): void
}>()

interface EditProfileFormData {
  name: string
  avatar?: string | File
  bio?: string
  phone?: string
}

// Toast state
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Avatar state
const userAvatar = ref<string>('')
const avatarPreview = ref<string>('')

// Form state
const form = reactive<EditProfileFormData>({
  name: '',
  avatar: undefined,
  bio: '',
  phone: ''
})

// Watch for user data changes to pre-fill form
watch(() => props.user, (newUser) => {
  if (newUser) {
    form.name = newUser.name || ''
    form.avatar = undefined
    userAvatar.value = newUser.avatar || ''
    avatarPreview.value = ''
    form.bio = newUser.bio || ''
    form.phone = newUser.phone || ''
  }
}, { immediate: true })

// Watch for modal open to reset avatar state
watch(() => props.isOpen, (isOpen) => {
  if (isOpen && props.user) {
    form.avatar = undefined
    userAvatar.value = props.user.avatar || ''
    avatarPreview.value = ''
  }
})

// Watch for loading state changes to show/hide toast
watch(() => props.isLoading, (loading, prevLoading) => {
  if (prevLoading && !loading) {
    // Loading just finished - don't show toast here, parent handles it
  }
})

// Form validation
const isFormValid = computed(() => {
  return form.name.trim().length > 0
})

// Show toast notification method (exposed for parent component)
const showToastMessage = (message: string, type: 'success' | 'error' = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

// Handle avatar file selection
const handleAvatarChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      showToastMessage('Please select an image file', 'error')
      return
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showToastMessage('Image must be less than 5MB', 'error')
      return
    }
    
    form.avatar = file
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

// Methods
const handleSubmit = () => {
  if (!isFormValid.value) {
    showToastMessage('Please fill in all required fields', 'error')
    return
  }

  // Handle avatar - only trim if it's a string, pass File as-is
  const avatarValue = typeof form.avatar === 'string' 
    ? form.avatar.trim() || undefined 
    : form.avatar

  emit('submit', {
    name: form.name.trim(),
    avatar: avatarValue,
    bio: form.bio?.trim() || undefined,
    phone: form.phone?.trim() || undefined
  })
}

const close = () => {
  if (!props.isLoading) {
    toast.show = false
    form.avatar = undefined
    userAvatar.value = props.user?.avatar || ''
    avatarPreview.value = ''
    emit('close')
  }
}

// Expose showToastMessage to parent
defineExpose({ showToastMessage })
</script>

<style scoped>
@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.animate-modal-in {
  animation: modalIn 0.2s ease-out;
}

/* Toast transitions */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(var(--color-secondary-rgb), 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(var(--color-secondary-rgb), 0.5);
}
</style>

