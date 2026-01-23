import { useQuery } from '@tanstack/vue-query'
import { computed, type Ref } from 'vue'
import { http } from '../http'
import type { GetMessagesResponse, MessageWithDetails } from '@/lib/typings/index.typings'

const fetchMessages = async (conversationId: string): Promise<MessageWithDetails[]> => {
  if (!conversationId) {
    console.log('[Messages] No conversationId provided')
    return []
  }
  console.log('[Messages] Fetching messages for conversationId:', conversationId)
  try {
    const { data } = await http.get<GetMessagesResponse>(`/message/conversation/${conversationId}`)
    console.log('[Messages] API Response:', data)
    return data.data as MessageWithDetails[]
  } catch (error) {
    console.error('[Messages] Error fetching messages:', error)
    throw error
  }
}

export const useMessages = (conversationIdRef: Ref<string | undefined>) => {
  return useQuery<MessageWithDetails[], Error>({
    queryKey: () => ['messages', conversationIdRef.value] as const,
    queryFn: () => fetchMessages(conversationIdRef.value!),
    enabled: computed(() => !!conversationIdRef.value),
    staleTime: 0,
    refetchOnWindowFocus: true,
    retry: 1,
  })
}
