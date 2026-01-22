<template>
  <div class="min-h-screen bg-background flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Toast Notification -->
      <Transition name="toast">
        <div
          v-if="toast.show"
          class="fixed bottom-6 right-6 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50"
          :class="toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
        >
          <i :class="toast.type === 'success' ? 'pi pi-check-circle' : 'pi pi-times-circle'" class="text-xl"></i>
          <span class="font-medium">{{ toast.message }}</span>
        </div>
      </Transition>

      <!-- Theme Toggle -->
      <div class="flex justify-end mb-4">
        <button
          @click="themeStore.toggleTheme()"
          class="p-2 rounded-lg text-secondary text-lg hover:text-primary transition-colors"
          :aria-label="themeStore.isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <i  :class="themeStore.isDark ? 'pi pi-sun' : 'pi pi-moon'"></i>
        </button>
      </div>

      <!-- Logo/Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-accent">Group Lending</h1>
        <p class="text-secondary mt-2">Reset your password</p>
      </div>

      <!-- Reset Password Form Card -->
      <div class="bg-card rounded-xl shadow-lg border border-border p-6 md:p-8">
        <!-- Success State -->
        <div v-if="success" class="text-center py-6">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="pi pi-check text-green-600 text-2xl"></i>
          </div>
          <h2 class="text-xl font-semibold text-foreground mb-2">Password Reset</h2>
          <p class="text-secondary mb-6">
            Your password has been successfully reset.
          </p>
          <router-link
            to="/login"
            class="inline-block px-6 py-3 bg-accent/70 text-primary rounded-lg hover:bg-accent/80 transition-colors"
          >
            Go to Login
          </router-link>
        </div>

        <!-- Form State -->
        <template v-else>
          <div class="text-center mb-6">
            <div class="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <i class="pi pi-lock text-secondary text-xl"></i>
            </div>
            <p class="text-secondary text-sm">
              Enter your new password below.
            </p>
          </div>

          <form @submit.prevent="handleResetPassword" class="space-y-5">
            <!-- New Password Field -->
            <div class="space-y-2">
              <label for="password" class="text-sm font-medium text-foreground">New Password</label>
              <div class="relative">
                <i class="pi pi-lock absolute left-3 top-1/2 -translate-y-1/2 text-secondary"></i>
                <input
                  id="password"
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="Enter new password"
                  class="w-full pl-10 pr-12 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring/60 focus:border-transparent transition-all duration-200"
                  required
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-foreground"
                >
                  <i :class="showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Confirm Password Field -->
            <div class="space-y-2">
              <label for="confirmPassword" class="text-sm font-medium text-foreground">Confirm Password</label>
              <div class="relative">
                <i class="pi pi-lock absolute left-3 top-1/2 -translate-y-1/2 text-secondary"></i>
                <input
                  id="confirmPassword"
                  v-model="form.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="Confirm new password"
                  class="w-full pl-10 pr-12 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring/60 focus:border-transparent transition-all duration-200"
                  required
                />
                <button
                  type="button"
                  @click="showConfirmPassword = !showConfirmPassword"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-foreground"
                >
                  <i :class="showConfirmPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Password Mismatch Error -->
            <div v-if="passwordMismatch" class="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              Passwords do not match
            </div>

            <!-- Error Message -->
            <div v-if="error" class="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              {{ error }}
            </div>

            <!-- Reset Button -->
            <button
              type="submit"
              :disabled="loading"
              class="w-full py-3 px-4 border-input rounded-lg bg-muted text-primary/80 hover:text-primary hover:bg-accent/60 font-medium focus:outline-none focus:ring-2 focus:ring-ring/60 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <span v-if="loading" class="flex items-center justify-center">
                <i class="pi pi-spinner pi-spin mr-2"></i>
                Resetting...
              </span>
              <span v-else>Reset Password</span>
            </button>
          </form>
        </template>
      </div>

      <!-- Back to Login Link -->
      <p class="text-center mt-6 text-secondary text-sm">
        Remember your password?
        <router-link
          to="/login"
          class="text-primary/80 hover:text-accent font-medium transition-colors"
        >
          Sign in
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useThemeStore } from '@/stores/theme.store'
import { useResetPasswordMutation } from '@/lib/apis/auth/reset-password.api'

const themeStore = useThemeStore()
const route = useRoute()
const resetToken = route.params.resetToken as string

const form = ref({
  password: '',
  confirmPassword: ''
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loading = ref(false)
const error = ref('')
const success = ref(false)

// Toast state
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

const passwordMismatch = computed(() => {
  return form.value.confirmPassword !== '' && 
         form.value.password !== form.value.confirmPassword
})

const resetPasswordMutation = useResetPasswordMutation(resetToken)

const handleResetPassword = async () => {
  error.value = ''
  
  if (passwordMismatch.value) {
    error.value = 'Passwords do not match'
    showToast('Passwords do not match', 'error')
    return
  }

  if (!form.value.password) {
    error.value = 'Please enter a password'
    showToast('Please enter a password', 'error')
    return
  }

  loading.value = true

  try {
    const response = await resetPasswordMutation.mutateAsync({
      password: form.value.password
    })

    if (response.success) {
      showToast('Password reset successfully!', 'success')
      success.value = true
    } else {
      error.value = response.message || 'Failed to reset password.'
      showToast(response.message || 'Failed to reset password.', 'error')
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Failed to reset password. Please try again.'
    showToast(err.response?.data?.message || 'Failed to reset password. Please try again.', 'error')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* Toast transitions */
.toast-enter-active {
  animation: slideInRight 0.3s ease-out;
}

.toast-leave-active {
  animation: slideOutRight 0.3s ease-in;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(100px);
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideOutRight {
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(100px);
  }
}
</style>

