import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: string
  name: string
  email: string
  // Add other user properties as needed
}

export const useAuthStore = defineStore('auth', () => {
  // State - stored in-memory only (NOT localStorage)
  const token = ref<string | null>(null)
  const user = ref<User | null>(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)

  // Actions
  function login(newToken: string, newUser: User) {
    token.value = newToken
    user.value = newUser
  }

  function logout() {
    token.value = null
    user.value = null
  }

  function setUser(newUser: User) {
    user.value = newUser
  }

  function hasToken(): boolean {
    return !!token.value
  }

  function getToken(): string | null {
    return token.value
  }

  return {
    // State
    token,
    user,
    // Getters
    isAuthenticated,
    // Actions
    login,
    logout,
    setUser,
    hasToken,
    getToken,
  }
})
