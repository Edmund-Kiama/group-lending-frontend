import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteNotificationResponse {
  success: boolean
  message: string
}

const softDeleteNotification = async (
  notificationId: ObjectId,
): Promise<SoftDeleteNotificationResponse> => {
  const { data } = await http.delete<SoftDeleteNotificationResponse>(
    `/notification/soft-delete/${notificationId}`,
  )
  return data
}

export const useSoftDeleteNotificationMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}
