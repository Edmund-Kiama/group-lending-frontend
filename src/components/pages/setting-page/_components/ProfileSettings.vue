<template>
  <section class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
      <i class="pi pi-user text-accent"></i>
      Profile Settings
    </h2>
    
    <div class="flex flex-col md:flex-row gap-6">
      <!-- Avatar Section -->
      <div class="flex flex-col items-center gap-4">
        <div class="relative">
          <img 
            v-if="profileForm.avatar"
            :src="profileForm.avatar" 
            :alt="profileForm.name"
            class="w-32 h-32 rounded-full border-4 border-secondary/20 shadow-lg bg-surface"
          />
          <div 
            v-else
            class="w-32 h-32 rounded-full border-4 border-secondary/20 shadow-lg bg-accent flex items-center justify-center text-primary font-bold text-3xl"
          >
            {{ getInitials(profileForm.name) }}
          </div>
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
            readonly
            disabled
            class="w-full px-4 py-3 bg-background/50 border border-secondary/30 rounded-lg text-secondary cursor-not-allowed"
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
          @click="emit('save')"
          class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
        >
          <i class="pi pi-check"></i>
          Save Changes
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import type { User } from '../../../../lib/typings/index.typings'

interface ProfileForm {
  name: string
  email: string
  avatar?: string
  role: string
}

interface Props {
  user: User
  modelValue: ProfileForm
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: ProfileForm): void
  (e: 'save'): void
}>()

const avatarInput = ref<HTMLInputElement | null>(null)

const profileForm = reactive({
  name: props.modelValue.name,
  email: props.modelValue.email,
  avatar: props.modelValue.avatar,
  role: props.modelValue.role
})

// Watch for prop changes
import { watch } from 'vue'
watch(() => props.modelValue, (newValue) => {
  Object.assign(profileForm, newValue)
}, { deep: true })

// Emit changes
watch(profileForm, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })

const roleBadgeClass = computed(() => {
  switch (props.user.role) {
    case 'admin': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
    default: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  }
})

const triggerAvatarUpload = () => {
  avatarInput.value?.click()
}

const getInitials = (name: string): string => {
  if (!name) return '?'
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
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
</script>

