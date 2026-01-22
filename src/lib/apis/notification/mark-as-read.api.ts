import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { Notification, MarkAsReadResponse, ObjectId } from '@/lib/typings/index.typings'

const markAsRead = async (notificationId: ObjectId): Promise<Notification> => {
  const { data } = await http.get<MarkAsReadResponse>(`/notification/${notificationId}/read`)
  return data.data
}

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: markAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}
