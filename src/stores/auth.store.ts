import { defineStore } from 'pinia'
import { ref, computed, Ref } from 'vue'
import { io, Socket } from 'socket.io-client'
import { User } from '@/lib/typings/user-typings'

let socket: Socket | null = null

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
    if (user.value?._id === data.userId) {
      user.value.status = data.status as 'online' | 'offline' | 'away'
      user.value.lastActive = data.lastActive
    }
  })

  return socket
}

const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(sessionStorage.getItem('token'))
  const storedUser = sessionStorage.getItem('user')
  const user = ref<User | null>(storedUser ? JSON.parse(storedUser) : null)

  if (token.value && user.value) {
    initSocket(token.value, user)
    updateStatus('online')
  }

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userStatus = computed(() => user.value?.status || 'offline')
  const isOnline = computed(() => userStatus.value === 'online')
  const isAway = computed(() => userStatus.value === 'away')

  function login(newToken: string, newUser: User) {
    token.value = newToken
    user.value = newUser
    sessionStorage.setItem('token', newToken)
    sessionStorage.setItem('user', JSON.stringify(newUser))

    initSocket(newToken, user)
    updateStatus('online')
  }

  function logout() {
    if (user.value) {
      updateStatus('offline')
    }

    disconnectSocket()

    token.value = null
    user.value = null
    sessionStorage.removeItem('token')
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
        }
      )

      if (response.ok) {
        const data = await response.json()
        if (data.success && data.data) {
          user.value.status = data.data.status
          user.value.lastActive = data.data.lastActive
          sessionStorage.setItem('user', JSON.stringify(user.value))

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
        }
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

  function subscribeToUserStatus(
    userIds: string[],
    callback: (data: { userId: string; status: string }) => void
  ) {
    if (socket?.connected) {
      socket.emit('subscribe:status', userIds)
      socket.on('user:status', callback)
    }
  }

  function unsubscribeFromUserStatus(
    callback?: (data: { userId: string; status: string }) => void
  ) {
    if (socket && callback) {
      socket.off('user:status', callback)
    }
  }

  let heartbeatInterval: ReturnType<typeof setInterval> | null = null

  function startHeartbeat() {
    if (heartbeatInterval) return

    heartbeatInterval = setInterval(() => {
      if (user.value?.status === 'online') {
        updateStatus('online')
      }
    }, 60000)
  }

  function stopHeartbeat() {
    if (heartbeatInterval) {
      clearInterval(heartbeatInterval)
      heartbeatInterval = null
    }
  }

  function handleActivity() {
    if (user.value?.status === 'away') {
      updateStatus('online')
    }
  }

  let inactivityTimeout: ReturnType<typeof setTimeout> | null = null

  function startInactivityTimer() {
    if (inactivityTimeout) clearTimeout(inactivityTimeout)

    inactivityTimeout = setTimeout(
      () => {
        if (user.value?.status === 'online') {
          updateStatus('away')
        }
      },
      5 * 60 * 1000
    )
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
