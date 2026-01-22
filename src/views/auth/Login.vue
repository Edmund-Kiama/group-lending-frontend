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
          <i :class="themeStore.isDark ? 'pi pi-sun' : 'pi pi-moon'"></i>
        </button>
      </div>

      <!-- Logo/Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-accent">Group Lending</h1>
        <p class="text-secondary mt-2">Sign in to your account</p>
      </div>

      <!-- Login Form Card -->
      <div class="bg-card rounded-xl shadow-lg border border-border p-6 md:p-8">
        <form @submit.prevent="handleLogin" class="space-y-5">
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
                placeholder="Enter your password"
                class="w-full pl-10 pr-12 py-3 rounded-lg border border-input bg-background text-primary placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring/60 focus:border-transparent transition-all duration-200"
                required
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
              >
                <i :class="showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
              </button>
            </div>
          </div>

          <!-- Remember Me & Forgot Password -->
          <div class="flex items-center justify-between">
            <label class="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                v-model="form.rememberMe"
                class="w-3 h-3 rounded border-muted bg-muted text-accent/60 focus:ring-ring/60 focus:ring-offset-0"
              />
              <span class="text-xs text-secondary">Remember me</span>
            </label>
            <router-link
              to="/forgot-password"
              class="text-xs text-primary/80 hover:text-accent/60 font-medium transition-colors"
            >
              Forgot password?
            </router-link>
          </div>

          <!-- Error Message -->
          <div v-if="error" class="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
            {{ error }}
          </div>

          <!-- Login Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 px-4 bg-muted text-primary/80 hover:text-primary hover:bg-accent/60  rounded-lg font-medium transition-all duration-200"
          >
            <span v-if="loading" class="flex items-center justify-center">
              <i class="pi pi-spinner pi-spin mr-2"></i>
              Signing in...
            </span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-border"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-background text-secondary">Or continue with</span>
          </div>
        </div>

        <!-- Social Login Buttons -->
        <div class="grid grid-cols-2 gap-3">
          <button
            type="button"
            class="flex items-center justify-center py-2.5 px-4 border border-input rounded-lg bg-muted text-primary/80 hover:text-primary hover:bg-accent/60 transition-colors"
          >
            <i class="pi pi-google mr-2"></i>
            <span class="text-sm font-medium">Google</span>
          </button>
          <button
            type="button"
            class="flex items-center justify-center py-2.5 px-4 border border-input rounded-lg bg-muted text-primary/80 hover:text-primary hover:bg-accent/60 transition-colors"
          >
            <i class="pi pi-apple mr-2"></i>
            <span class="text-sm font-medium">Apple</span>
          </button>
        </div>
      </div>

      <!-- Sign Up Link -->
      <p class="text-center mt-6 text-secondary text-sm">
        Don't have an account?
        <router-link
          to="/signup"
          class=" text-primary/80 hover:text-accent/60 font-medium transition-colors"
        >
          Sign up
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'
import { useLoginMutation } from '@/lib/apis/auth/login.api'

const themeStore = useThemeStore()
const authStore = useAuthStore()
const router = useRouter()

const form = ref({
  email: '',
  password: '',
  rememberMe: false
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

const loginMutation = useLoginMutation()

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    const response = await loginMutation.mutateAsync({
      email: form.value.email,
      password: form.value.password
    })

    if (response.success && response.data) {
      authStore.login(response.data.token, response.data.user)
      showToast('Login successful! Welcome back.', 'success')
      router.push('/')
    } else {
      error.value = response.message || 'Login failed. Please try again.'
      showToast(response.message || 'Login failed. Please try again.', 'error')
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Invalid email or password. Please try again.'
    showToast(err.response?.data?.message || 'Invalid email or password. Please try again.', 'error')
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

