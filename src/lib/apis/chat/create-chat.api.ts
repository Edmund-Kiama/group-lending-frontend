import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { CreateChatRequest, CreateChatResponse } from '@/lib/typings/index.typings'

const createChat = async (payload: CreateChatRequest): Promise<CreateChatResponse> => {
  const { data } = await http.post<CreateChatResponse>('/chat', payload)
  return data
}

export const useCreateChatMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createChat,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}
