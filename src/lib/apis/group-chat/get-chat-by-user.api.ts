import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { GetChatByUserResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchChatByUserId = async (userId: ObjectId) => {
  const { data } = await http.get<GetChatByUserResponse>(`/group-chat/user/${userId}`)
  return data.data
}

export const useChatByUserId = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['chats', 'user', userId],
    queryFn: () => fetchChatByUserId(userId),
    enabled: !!userId,
  })
}
