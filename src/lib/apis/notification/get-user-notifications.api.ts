import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { Notification, UserNotificationsResponse } from '@/lib/typings/index.typings'

const fetchUserNotifications = async (): Promise<Notification[]> => {
  const { data } = await http.get<UserNotificationsResponse>('/notification/user')
  return data.data
}

export const useUserNotifications = () => {
  return useQuery({
    queryKey: ['notifications', 'user'],
    queryFn: fetchUserNotifications,
  })
}
