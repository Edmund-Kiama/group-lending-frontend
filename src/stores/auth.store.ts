import { defineStore } from 'pinia'
import { ref, computed, Ref } from 'vue'
import { io, Socket } from 'socket.io-client'

export interface User {
  _id: string
  name: string
  email: string
  avatar?: string
  status?: 'online' | 'offline' | 'away'
  role: 'admin' | 'member'
  bio?: string
  phone?: string
  isVerified?: boolean
  lastActive?: Date | string
  privacySettings?: {
    profileVisibility: 'public' | 'members' | 'private'
    showOnlineStatus: boolean
    allowFriendRequests: boolean
    showActivityStatus: boolean
  }
  notificationPreferences?: {
    emailEnabled: boolean
    pushEnabled: boolean
    types: {
      GROUP_CREATED: boolean
      GROUP_MEMBER_ADDED: boolean
      GROUP_INVITE_CREATED: boolean
      GROUP_INVITE_DECLINED: boolean
      GROUP_INVITE_ACCEPTED: boolean
      GROUP_MEETING_CREATED: boolean
      GROUP_MEETING_INVITATION: boolean
      GROUP_MEETING_ACCEPTED: boolean
      GROUP_MEETING_DECLINED: boolean
      POSITION_CREATED: boolean
      POSITION_DELETED: boolean
      ELECTION_CREATED: boolean
      ELECTION_DELETED: boolean
      CANDIDATE_NOMINATED: boolean
      USER_CREATION: boolean
      ADMIN_CREATION: boolean
    }
  }
  themePreferences?: {
    accentColor: 'purple' | 'blue' | 'green' | 'orange' | 'red' | 'pink'
    isDark: boolean
  }
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Socket.io instance
let socket: Socket | null = null

// Initialize socket connection
const initSocket = (token: string, user: Ref<User | null>) => {
  if (socket?.connected) return socket

  socket = io(import.meta.env.VITE_API_URL || 'http://localhost:3000', {
    auth: { token },
    transports: ['websocket', 'polling'],
  })

  socket.on('connect', () => {
    console.log('Socket connected:', socket?.id)
  })

  socket.on('disconnect', () => {
    console.log('Socket disconnected')
  })

  socket.on('user:status', (data: { userId: string; status: string; lastActive: string }) => {
    // Update user status in store when received
    if (user.value?._id === data.userId) {
      user.value.status = data.status as 'online' | 'offline' | 'away'
      user.value.lastActive = data.lastActive
    }
  })

  return socket
}

// Disconnect socket
const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const useAuthStore = defineStore('auth', () => {
  // Rehydrate token from sessionStorage
  const token = ref<string | null>(sessionStorage.getItem('token'))
  const storedUser = sessionStorage.getItem('user')
  const user = ref<User | null>(storedUser ? JSON.parse(storedUser) : null)

  // Initialize socket connection when token exists
  if (token.value && user.value) {
    initSocket(token.value, user.value)
    // Set initial status to online
    updateStatus('online')
  }

  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userStatus = computed(() => user.value?.status || 'offline')
  const isOnline = computed(() => userStatus.value === 'online')
  const isAway = computed(() => userStatus.value === 'away')

  // Actions
  function login(newToken: string, newUser: User) {
    token.value = newToken
    user.value = newUser
    sessionStorage.setItem('token', newToken) // persist token in sessionStorage
    sessionStorage.setItem('user', JSON.stringify(newUser))

    // Initialize socket connection
    initSocket(newToken, user.value)

    // Set status to online on login
    updateStatus('online')
  }

  function logout() {
    // Set status to offline before disconnecting
    if (user.value) {
      updateStatus('offline')
    }

    // Disconnect socket
    disconnectSocket()

    token.value = null
    user.value = null
    sessionStorage.removeItem('token') // remove on logout
    sessionStorage.removeItem('user')
  }

  function setUser(newUser: User) {
    user.value = newUser
    sessionStorage.setItem('user', JSON.stringify(newUser))
  }

  function hasToken(): boolean {
    return !!token.value
  }

  function getToken(): string | null {
    return token.value
  }

  function getUser(): User | null {
    return user.value
  }

  // Update user status - makes it reactive
  async function updateStatus(status: 'online' | 'offline' | 'away') {
    if (!user.value) return

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1'}/user/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token.value}`,
          },
          body: JSON.stringify({ status }),
        },
      )

      if (response.ok) {
        const data = await response.json()
        if (data.success && data.data) {
          // Update local state immediately (optimistic update)
          user.value.status = data.data.status
          user.value.lastActive = data.data.lastActive
          sessionStorage.setItem('user', JSON.stringify(user.value))

          // Emit via socket for real-time updates
          if (socket?.connected) {
            socket.emit('status:change', {
              userId: user.value._id,
              status: data.data.status,
            })
          }
        }
      }
    } catch (error) {
      console.error('Failed to update status:', error)
    }
  }

  // Update user profile
  async function updateProfile(profileData: Partial<User>) {
    if (!user.value || !token.value) return

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/v1/user/profile`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token.value}`,
          },
          body: JSON.stringify(profileData),
        },
      )

      if (response.ok) {
        const data = await response.json()
        if (data.success && data.data) {
          user.value = { ...user.value, ...data.data }
          sessionStorage.setItem('user', JSON.stringify(user.value))
          return data.data
        }
      }
    } catch (error) {
      console.error('Failed to update profile:', error)
      throw error
    }
  }

  // Subscribe to status changes of specific users
  function subscribeToUserStatus(
    userIds: string[],
    callback: (data: { userId: string; status: string }) => void,
  ) {
    if (socket?.connected) {
      socket.emit('subscribe:status', userIds)
      socket.on('user:status', callback)
    }
  }

  // Unsubscribe from status changes
  function unsubscribeFromUserStatus(
    callback?: (data: { userId: string; status: string }) => void,
  ) {
    if (socket && callback) {
      socket.off('user:status', callback)
    }
  }

  // Update status periodically (heartbeat) to keep "online" status
  let heartbeatInterval: ReturnType<typeof setInterval> | null = null

  function startHeartbeat() {
    if (heartbeatInterval) return

    heartbeatInterval = setInterval(() => {
      if (user.value?.status === 'online') {
        updateStatus('online')
      }
    }, 60000) // Every minute
  }

  function stopHeartbeat() {
    if (heartbeatInterval) {
      clearInterval(heartbeatInterval)
      heartbeatInterval = null
    }
  }

  // Auto-update status based on activity
  function handleActivity() {
    if (user.value?.status === 'away') {
      updateStatus('online')
    }
  }

  // Set status to away when user is inactive
  let inactivityTimeout: ReturnType<typeof setTimeout> | null = null

  function startInactivityTimer() {
    if (inactivityTimeout) clearTimeout(inactivityTimeout)

    inactivityTimeout = setTimeout(
      () => {
        if (user.value?.status === 'online') {
          updateStatus('away')
        }
      },
      5 * 60 * 1000,
    ) // 5 minutes of inactivity
  }

  function clearInactivityTimer() {
    if (inactivityTimeout) {
      clearTimeout(inactivityTimeout)
      inactivityTimeout = null
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    userStatus,
    isOnline,
    isAway,
    login,
    logout,
    setUser,
    hasToken,
    getToken,
    getUser,
    updateStatus,
    updateProfile,
    subscribeToUserStatus,
    unsubscribeFromUserStatus,
    startHeartbeat,
    stopHeartbeat,
    handleActivity,
    startInactivityTimer,
    clearInactivityTimer,
  }
})
