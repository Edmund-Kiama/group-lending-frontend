<template>
  <div class="min-h-screen bg-background flex items-center justify-center p-4">
    <div class="max-w-md w-full">
      <!-- Loading State -->
      <div v-if="isLoading" class="bg-surface rounded-2xl p-8 shadow-lg text-center">
        <i class="pi pi-spin pi-spinner text-5xl text-primary mb-4"></i>
        <h2 class="text-xl font-semibold text-primary mb-2">Verifying your email...</h2>
        <p class="text-secondary">Please wait while we verify your account.</p>
      </div>

      <!-- Success State -->
      <div v-else-if="isSuccess" class="bg-surface rounded-2xl p-8 shadow-lg text-center">
        <div class="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <i class="pi pi-check text-4xl text-green-500 dark:text-green-400"></i>
        </div>
        <h2 class="text-2xl font-semibold text-primary mb-2">Email Verified!</h2>
        <p class="text-secondary mb-6">{{ successMessage }}</p>
       
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="bg-surface rounded-2xl p-8 shadow-lg text-center">
        <div class="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <i class="pi pi-times text-4xl text-red-500 dark:text-red-400"></i>
        </div>
        <h2 class="text-2xl font-semibold text-primary mb-2">Verification Failed</h2>
        <p class="text-secondary mb-6">{{ errorMessage }}</p>
        <div class="space-y-3">
          <button 
            @click="retryVerification"
            class="w-full py-3 px-6 bg-primary/50 text-white rounded-xl font-medium hover:bg-accent/90 transition-colors"
          >
            Request New Link
          </button>
          <button 
            @click="goToHome"
            class="w-full py-3 px-6 bg-secondary/10 text-secondary rounded-xl font-medium hover:bg-secondary/20 transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { verifyEmail } from '@/lib/apis/user/verify-email.api'

const route = useRoute()
const router = useRouter()

const isLoading = ref(true)
const isSuccess = ref(false)
const error = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const token = route.query.token as string
const userId = route.query.userId as string

onMounted(async () => {
  if (!token || !userId) {
    error.value = true
    errorMessage.value = 'Invalid verification link. Missing token or user ID.'
    isLoading.value = false
    return
  }

  try {
    const response = await verifyEmail(token, userId)
    isSuccess.value = true
    successMessage.value = response.message
  } catch (err: any) {
    error.value = true
    errorMessage.value = err.response?.data?.message || 'Failed to verify email. Please try again.'
  } finally {
    isLoading.value = false
  }
})

const goToProfile = () => {
  router.push('/profile')
}

const goToHome = () => {
  router.push('/')
}

const retryVerification = () => {
  router.push('/profile')
}
</script>

