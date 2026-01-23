import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { DeleteChatResponse, ObjectId } from '@/lib/typings/index.typings'

const removeParticipant = async (
  chatId: ObjectId,
  userId: ObjectId,
): Promise<DeleteChatResponse> => {
  const { data } = await http.delete<DeleteChatResponse>(`/chat/${chatId}/participants/${userId}`)
  return data
}

export const useRemoveParticipantMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ chatId, userId }: { chatId: ObjectId; userId: ObjectId }) =>
      removeParticipant(chatId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}
