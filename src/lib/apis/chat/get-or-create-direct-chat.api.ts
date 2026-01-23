import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GetChatByIdResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchDirectChat = async (userId: ObjectId) => {
  const { data } = await http.get<GetChatByIdResponse>(`/chat/direct/${userId}`)
  return data.data
}

export const useDirectChat = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['chats', 'direct', userId],
    queryFn: () => fetchDirectChat(userId),
    enabled: !!userId,
  })
}
