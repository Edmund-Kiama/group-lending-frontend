import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { ChatMessagesResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchChatByGroupId = async (groupId: ObjectId) => {
  const { data } = await http.get<ChatMessagesResponse>(`/group-chat/group/${groupId}`)
  return data.data
}

export const useChatByGroupId = (groupId: ObjectId) => {
  return useQuery({
    queryKey: ['chats', 'group', groupId],
    queryFn: () => fetchChatByGroupId(groupId),
    enabled: !!groupId,
  })
}
