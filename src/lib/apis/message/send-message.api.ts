import { useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { SendMessageRequest, SendMessageResponse, Message } from '@/lib/typings/index.typings'

const sendMessageRequest = async (data: SendMessageRequest): Promise<Message> => {
  const response = await http.post<SendMessageResponse>('/message', data)
  return response.data.data as Message
}

export const useSendMessage = () => {
  const queryClient = useQueryClient()

  const sendMessage = async (data: SendMessageRequest): Promise<Message> => {
    const result = await sendMessageRequest(data)

    // Invalidate messages cache for this conversation to refresh the chat window
    if (data.conversationId) {
      queryClient.invalidateQueries({ queryKey: ['messages', data.conversationId] })
    }

    // Invalidate chats list to update last message preview in sidebar
    queryClient.invalidateQueries({ queryKey: ['chats'] })

    return result
  }

  return {
    sendMessage,
  }
}
