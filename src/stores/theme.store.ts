import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useAuthStore } from './auth.store'

export type AccentColor = 'purple' | 'blue' | 'green' | 'orange' | 'red' | 'pink'

const ACCENT_COLORS: Record<AccentColor, string> = {
  purple: '#8b5cf6',
  blue: '#3b82f6',
  green: '#10b981',
  orange: '#f97316',
  red: '#ef4444',
  pink: '#ec4899',
}

export const useThemeStore = defineStore('theme', () => {
  // State
  const isDark = ref(false)
  const accentColor = ref<AccentColor>('purple')
  const isLoading = ref(false)

  // Get auth store for API calls
  const authStore = useAuthStore()

  // Initialize theme from user data in authStore
  function loadFromUser() {
    const user = authStore.user
    if (user?.themePreferences) {
      isDark.value = user.themePreferences.isDark ?? false
      accentColor.value = user.themePreferences.accentColor ?? 'purple'
      applyTheme()
    }
  }

  // Apply theme changes to the DOM
  function applyTheme() {
    // Apply dark mode
    if (isDark.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    // Apply accent color CSS variable
    const accentHex = ACCENT_COLORS[accentColor.value]
    document.documentElement.style.setProperty('--color-accent-dynamic', accentHex)
    document.documentElement.style.setProperty('--color-accent', accentHex)
    document.documentElement.style.setProperty('--color-ring', accentHex)
    document.documentElement.style.setProperty('--color-greenbutton', accentHex)
  }

  // Set accent color and save to API
  async function setAccentColor(color: AccentColor) {
    accentColor.value = color
    applyTheme()
    await saveTheme()
  }

  // Toggle dark mode and save to API
  async function toggleTheme() {
    isDark.value = !isDark.value
    applyTheme()
    await saveTheme()
  }

  // Set dark mode specifically
  async function setDarkMode(dark: boolean) {
    isDark.value = dark
    applyTheme()
    await saveTheme()
  }

  // Save theme preferences to API
  async function saveTheme() {
    isLoading.value = true
    try {
      await authStore.updateProfile({
        themePreferences: {
          isDark: isDark.value,
          accentColor: accentColor.value,
        },
      })
      console.log('Theme preferences saved to API')
    } catch (error) {
      console.error('Failed to save theme preferences:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }

  return {
    isDark,
    accentColor,
    isLoading,
    loadFromUser,
    applyTheme,
    setAccentColor,
    toggleTheme,
    setDarkMode,
    saveTheme,
  }
})
