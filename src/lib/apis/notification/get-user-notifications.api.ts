import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Notification } from '@/lib/typings/index.typings'

export interface NotificationFilters {
  isRead?: boolean
  type?: string
  search?: string
  page?: number
  limit?: number
}

export interface NotificationResponseData {
  success: boolean
  data: Notification[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
  counts: {
    total: number
    unread: number
    group: number
    meeting: number
    election: number
    system: number
  }
  message?: string
}

const fetchUserNotifications = async (
  filters?: NotificationFilters,
): Promise<NotificationResponseData> => {
  // Build query params
  const params: Record<string, string> = {}
  if (filters?.isRead !== undefined) {
    params.isRead = String(filters.isRead)
  }
  if (filters?.type) {
    params.type = filters.type
  }
  if (filters?.search) {
    params.search = filters.search
  }
  if (filters?.page) {
    params.page = String(filters.page)
  }
  if (filters?.limit) {
    params.limit = String(filters.limit)
  }

  const queryString = new URLSearchParams(params).toString()
  const url = '/notification/user' + (queryString ? '?' + queryString : '')

  const response = await http.get<NotificationResponseData>(url)
  return response.data
}

export const useUserNotifications = (
  filters?: NotificationFilters | (() => NotificationFilters),
) => {
  return useQuery({
    queryKey: ['notifications', 'user', filters],
    queryFn: () => {
      if (typeof filters === 'function') {
        return fetchUserNotifications(filters())
      }
      return fetchUserNotifications(filters)
    },
  })
}

// API function to mark all notifications as read
const markAllAsRead = async (): Promise<{
  success: boolean
  message: string
  modifiedCount: number
}> => {
  const response = await http.put<{ success: boolean; message: string; modifiedCount: number }>(
    '/notification/user/read-all',
  )
  return response.data
}

// API function to toggle single notification read status
const toggleNotificationReadStatus = async (
  notificationId: string,
): Promise<{
  success: boolean
  data: Notification
  message: string
}> => {
  const response = await http.put<{
    success: boolean
    data: Notification
    message: string
  }>('/notification/' + notificationId + '/toggle-read')
  return response.data
}

// API function to delete a single notification (soft delete)
const deleteNotification = async (
  notificationId: string,
): Promise<{
  success: boolean
  message: string
  data: { _id: string }
}> => {
  const response = await http.delete<{
    success: boolean
    message: string
    data: { _id: string }
  }>('/notification/user/soft-delete/' + notificationId)
  return response.data
}

// API function to delete multiple notifications (soft delete)
const deleteMultipleNotifications = async (
  notificationIds: string[],
): Promise<{
  success: boolean
  message: string
  deletedCount: number
}> => {
  const response = await http.delete<{
    success: boolean
    message: string
    deletedCount: number
  }>('/notification/user/soft-delete-multiple', { data: { notificationIds } })
  return response.data
}

// API function to toggle read status for multiple notifications
const toggleMultipleNotificationsReadStatus = async (
  notificationIds: string[],
  isRead: boolean,
): Promise<{
  success: boolean
  message: string
  modifiedCount: number
}> => {
  const response = await http.put<{
    success: boolean
    message: string
    modifiedCount: number
  }>('/notification/user/toggle-multiple-read', { notificationIds, isRead })
  return response.data
}

export {
  markAllAsRead,
  toggleNotificationReadStatus,
  deleteNotification,
  deleteMultipleNotifications,
  toggleMultipleNotificationsReadStatus,
}
