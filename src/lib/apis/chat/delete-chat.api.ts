import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { DeleteChatResponse, ObjectId } from '@/lib/typings/index.typings'

const deleteChat = async (chatId: ObjectId): Promise<DeleteChatResponse> => {
  const { data } = await http.delete<DeleteChatResponse>(`/chat/soft-delete/${chatId}`)
  return data
}

export const useDeleteChatMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteChat,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}
