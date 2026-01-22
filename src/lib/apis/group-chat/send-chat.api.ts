import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { SendMessageRequest, SendMessageResponse } from '@/lib/typings/index.typings'

const sendChat = async (payload: SendMessageRequest) => {
  const { data } = await http.post<SendMessageResponse>('/group-chat', payload)
  return data.data
}

export const useSendChatMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: sendChat,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}
