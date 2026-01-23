import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { ChatListResponse } from '@/lib/typings/index.typings'

const fetchChats = async () => {
  const { data } = await http.get<ChatListResponse>('/chat')
  return data.data
}

export const useChats = () => {
  return useQuery({
    queryKey: ['chats'],
    queryFn: fetchChats,
  })
}
