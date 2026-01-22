<template>
  <div class="min-h-screen bg-background flex items-center justify-center p-4">
    <div class="w-full max-w-md">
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
        <div v-if="emailSent" class="text-center py-6">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="pi pi-envelope text-green-600 text-2xl"></i>
          </div>
          <h2 class="text-xl font-semibold text-foreground mb-2">Check your email</h2>
          <p class="text-secondary mb-6">
            We've sent a password reset link to <strong>{{ form.email }}</strong>
          </p>
          <button
            @click="emailSent = false"
            class="text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Send to a different email
          </button>
        </div>

        <!-- Form State -->
        <template v-else>
          <div class="text-center mb-6">
            <div class="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <i class="pi pi-lock text-secondary text-xl"></i>
            </div>
            <p class="text-secondary text-sm">
              Enter your email address and we'll send you a link to reset your password.
            </p>
          </div>

          <form @submit.prevent="handleResetPassword" class="space-y-5">
            <!-- Email Field -->
            <div class="space-y-2">
              <label for="email" class="text-sm font-medium text-foreground">Email</label>
              <div class="relative">
                <i class="pi pi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-secondary"></i>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  placeholder="Enter your email"
                  class="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring/60 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
            </div>

            <!-- Error Message -->
            <div v-if="error" class="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              {{ error }}
            </div>

            <!-- Reset Button -->
            <button
              type="submit"
              :disabled="loading"
              class="w-full py-3 px-4  border-input rounded-lg bg-muted text-primary/80 hover:text-primary hover:bg-accent/60 font-medium focus:outline-none focus:ring-2 focus:ring-ring/60 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <span v-if="loading" class="flex items-center justify-center">
                <i class="pi pi-spinner pi-spin mr-2"></i>
                Sending...
              </span>
              <span v-else>Send Reset Link</span>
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
import { ref } from 'vue'
import { useThemeStore } from '@/stores/theme.store'

const themeStore = useThemeStore()

const form = ref({
  email: ''
})

const loading = ref(false)
const error = ref('')
const emailSent = ref(false)

const handleResetPassword = async () => {
  error.value = ''
  loading.value = true

  try {
    // Simulate API call - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock successful email send
    emailSent.value = true
  } catch (err) {
    error.value = 'Failed to send reset email. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

