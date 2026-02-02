import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface MarkMessagesReadResponse {
  success: boolean
  message: string
}

const markMessagesAsRead = async (
  conversationId: ObjectId,
  messageId?: ObjectId,
): Promise<MarkMessagesReadResponse> => {
  const { data } = await http.put<MarkMessagesReadResponse>(
    `/message/conversation/${conversationId}/read`,
    messageId ? { messageId } : {},
  )
  return data
}

export const useMarkMessagesReadMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      conversationId,
      messageId,
    }: {
      conversationId: ObjectId
      messageId?: ObjectId
    }) => markMessagesAsRead(conversationId, messageId),
    onSuccess: () => {
      // Invalidate chats query to refetch and update unread counts
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}
