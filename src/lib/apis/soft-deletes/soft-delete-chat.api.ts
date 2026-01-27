import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteChatResponse {
  success: boolean
  message: string
}

const softDeleteChat = async (chatId: ObjectId): Promise<SoftDeleteChatResponse> => {
  const { data } = await http.delete<SoftDeleteChatResponse>(`/chat/soft-delete/${chatId}`)
  return data
}

export const useSoftDeleteChatMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteChat,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}
