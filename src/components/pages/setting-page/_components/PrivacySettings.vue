<template>
  <section class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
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
          type="button"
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
          type="button"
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
          type="button"
        >
          <span 
            class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
            :class="privacyForm.showActivityStatus ? 'left-8' : 'left-1'"
          ></span>
        </button>
      </div>

      <div class="flex gap-3">
        <button 
          @click="emit('save')"
          class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
        >
          <i class="pi pi-check"></i>
          Save Privacy Settings
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

interface PrivacyForm {
  profileVisibility: 'public' | 'members' | 'private'
  showOnlineStatus: boolean
  allowFriendRequests: boolean
  showActivityStatus: boolean
}

interface Props {
  modelValue: PrivacyForm
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: PrivacyForm): void
  (e: 'save'): void
}>()

const privacyForm = reactive({
  profileVisibility: props.modelValue.profileVisibility,
  showOnlineStatus: props.modelValue.showOnlineStatus,
  allowFriendRequests: props.modelValue.allowFriendRequests,
  showActivityStatus: props.modelValue.showActivityStatus
})

// Watch for prop changes
import { watch } from 'vue'
watch(() => props.modelValue, (newValue) => {
  Object.assign(privacyForm, newValue)
}, { deep: true })

// Emit changes
watch(privacyForm, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })
</script>

