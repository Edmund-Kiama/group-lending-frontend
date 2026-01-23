import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: string
  name: string
  email: string
  // Add other user properties as needed
}
export const useAuthStore = defineStore('auth', () => {
  // Rehydrate token from sessionStorage
  const token = ref<string | null>(sessionStorage.getItem('token'))
  const user = ref<User | null>(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)

  // Actions
  function login(newToken: string, newUser: User) {
    token.value = newToken
    user.value = newUser
    sessionStorage.setItem('token', newToken) // persist token in sessionStorage
  }

  function logout() {
    token.value = null
    user.value = null
    sessionStorage.removeItem('token') // remove on logout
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
    token,
    user,
    isAuthenticated,
    login,
    logout,
    setUser,
    hasToken,
    getToken,
  }
})
