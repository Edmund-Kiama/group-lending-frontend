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
        <p class="text-secondary mt-2">Create your account</p>
      </div>

      <!-- Signup Form Card -->
      <div class="bg-background rounded-xl shadow-lg border border-border p-6 md:p-8">
        <form @submit.prevent="handleSignup" class="space-y-4">
          <!-- Name Field -->
          <div class="space-y-2">
            <label for="name" class="text-sm font-medium text-primary">Full Name</label>
            <div class="relative">
              <i class="pi pi-user absolute left-3 top-1/2 -translate-y-1/2 text-secondary"></i>
              <input
                id="name"
                v-model="form.name"
                type="text"
                placeholder="Enter your full name"
                class="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background text-primary placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring/60 focus:border-transparent transition-all duration-200"
                required
              />
            </div>
          </div>

          <!-- Email Field -->
          <div class="space-y-2">
            <label for="email" class="text-sm font-medium text-primary">Email</label>
            <div class="relative">
              <i class="pi pi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-secondary"></i>
              <input
                id="email"
                v-model="form.email"
                type="email"
                placeholder="Enter your email"
                class="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background text-primary placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring/60 focus:border-transparent transition-all duration-200"
                required
              />
            </div>
          </div>

          <!-- Password Field -->
          <div class="space-y-2">
            <label for="password" class="text-sm font-medium text-primary">Password</label>
            <div class="relative">
              <i class="pi pi-lock absolute left-3 top-1/2 -translate-y-1/2 text-secondary"></i>
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Create a password"
                class="w-full pl-10 pr-12 py-3 rounded-lg border border-input bg-background text-primary placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring/60 focus:border-transparent transition-all duration-200"
                required
                minlength="8"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
              >
                <i :class="showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
              </button>
            </div>
            <p class="text-[11px] text-secondary/70">Must be at least 8 characters</p>
          </div>

          <!-- Confirm Password Field -->
          <div class="space-y-2">
            <label for="confirmPassword" class="text-sm font-medium text-primary">Confirm Password</label>
            <div class="relative">
              <i class="pi pi-lock absolute left-3 top-1/2 -translate-y-1/2 text-secondary"></i>
              <input
                id="confirmPassword"
                v-model="form.confirmPassword"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Confirm your password"
                class="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background text-primary placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring/60 focus:border-transparent transition-all duration-200"
                required
              />
            </div>
          </div>

          <!-- Terms Checkbox -->
          <div class="flex items-start space-x-2">
            <input
              type="checkbox"
              id="terms"
              v-model="form.acceptTerms"
              class="w-3 h-3 mt-0.5 rounded border-input bg-background text-primary focus:ring-ring/60 focus:ring-offset-0"
              required
            />
            <label for="terms" class="text-xs text-secondary">
              I agree to the
              <a href="#" class="text-primary/80 hover:text-accent">Terms of Service</a>
              and
              <a href="#" class="text-primary/80 hover:text-accent">Privacy Policy</a>
            </label>

          </div>

          <!-- Error Message -->
          <div v-if="error" class="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
            {{ error }}
          </div>

          <!-- Signup Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 px-4  bg-muted text-primary/80 hover:text-primary hover:bg-accent/60  rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-ring/60 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            <span v-if="loading" class="flex items-center justify-center">
              <i class="pi pi-spinner pi-spin mr-2"></i>
              Creating account...
            </span>
            <span v-else>Create Account</span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative my-5">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-border"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-background text-secondary">Or sign up with</span>
          </div>
        </div>

        <!-- Social Signup Buttons -->
        <div class="grid grid-cols-2 gap-3">
          <button
            type="button"
            class="flex items-center justify-center py-2.5 px-4 border border-input rounded-lg  bg-muted text-primary/80 hover:text-primary hover:bg-accent/60  transition-colors"
          >
            <i class="pi pi-google mr-2"></i>
            <span class="text-sm font-medium">Google</span>
          </button>
          <button
            type="button"
            class="flex items-center justify-center py-2.5 px-4 border border-input rounded-lg bg-muted text-primary/80 hover:text-primary hover:bg-accent/60   transition-colors"
          >
            <i class="pi pi-apple mr-2"></i>
            <span class="text-sm font-medium">Apple</span>
          </button>
        </div>
      </div>

      <!-- Login Link -->
      <p class="text-center mt-6 text-secondary text-sm">
        Already have an account?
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
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme.store'
import { useSignUpMutation } from '@/lib/apis/auth/sign-up.api'

const themeStore = useThemeStore()
const router = useRouter()

const form = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
})

const loading = ref(false)
const error = ref('')
const showPassword = ref(false)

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

const signUpMutation = useSignUpMutation()

const handleSignup = async () => {
  error.value = ''
  
  // Validate passwords match
  if (form.value.password !== form.value.confirmPassword) {
    error.value = 'Passwords do not match.'
    showToast('Passwords do not match.', 'error')
    return
  }
  
  // Validate password length
  if (form.value.password.length < 8) {
    error.value = 'Password must be at least 8 characters.'
    showToast('Password must be at least 8 characters.', 'error')
    return
  }

  loading.value = true

  try {
    const response = await signUpMutation.mutateAsync({
      name: form.value.name,
      email: form.value.email,
      password: form.value.password
    })

    if (response.success) {
      showToast('Account created successfully! Redirecting to login...', 'success')
      setTimeout(() => {
        router.push('/login')
      }, 2000)
    } else {
      error.value = response.message || 'Failed to create account.'
      showToast(response.message || 'Failed to create account.', 'error')
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Failed to create account. Please try again.'
    showToast(err.response?.data?.message || 'Failed to create account. Please try again.', 'error')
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


