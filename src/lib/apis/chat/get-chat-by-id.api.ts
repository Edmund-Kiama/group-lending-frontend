import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GetChatByIdResponse, ObjectId } from '@/lib/typings/index.typings'

export const fetchChatById = async (chatId: ObjectId) => {
  const { data } = await http.get<GetChatByIdResponse>(`/chat/${chatId}`)
  return data.data
}

export const useChatById = (chatId: ObjectId) => {
  return useQuery({
    queryKey: ['chats', chatId],
    queryFn: () => fetchChatById(chatId),
    enabled: !!chatId,
  })
}
