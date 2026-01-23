import axios from 'axios'
import { useAuthStore } from '@/stores/auth.store'

console.log(import.meta.env.VITE_API_BASE_URL)
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
})

// Request interceptor to add auth token
http.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()
    const token = authStore.getToken()
    console.log("token >>", token)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)
