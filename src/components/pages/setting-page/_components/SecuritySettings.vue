<template>
  <section class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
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
              type="button"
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
              type="button"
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
              type="button"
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
          @click="emit('updatePassword')"
          class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
        >
          <i class="pi pi-lock"></i>
          Update Password
        </button>
        <button 
          @click="emit('reset')"
          class="px-6 py-3 bg-background border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'

interface SecurityForm {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

interface Props {
  modelValue: SecurityForm
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: SecurityForm): void
  (e: 'updatePassword'): void
  (e: 'reset'): void
}>()

const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const securityForm = reactive({
  currentPassword: props.modelValue.currentPassword,
  newPassword: props.modelValue.newPassword,
  confirmPassword: props.modelValue.confirmPassword
})

// Watch for prop changes
import { watch } from 'vue'
watch(() => props.modelValue, (newValue) => {
  Object.assign(securityForm, newValue)
}, { deep: true })

// Emit changes
watch(securityForm, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })

const passwordValidation = computed(() => ({
  length: securityForm.newPassword.length >= 6,
  number: /\d/.test(securityForm.newPassword),
  match: securityForm.newPassword === securityForm.confirmPassword && securityForm.newPassword.length > 0
}))
</script>

