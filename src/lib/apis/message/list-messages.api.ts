import { useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, watch } from 'vue'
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
  const queryClient = useQueryClient()

  // Force refetch when conversationId changes
  watch(
    () => conversationIdRef.value,
    (newId, oldId) => {
      if (newId && newId !== oldId) {
        console.log('[Messages] Forcing refetch for conversation:', newId)
        // Cancel any pending query and force refetch
        queryClient.cancelQueries({ queryKey: ['messages'] })
        queryClient.invalidateQueries({ queryKey: ['messages', newId] })
      }
    },
  )

  return useQuery<MessageWithDetails[], Error>({
    queryKey: () => ['messages', conversationIdRef.value] as const,
    queryFn: () => fetchMessages(conversationIdRef.value!),
    enabled: computed(() => !!conversationIdRef.value),
    staleTime: 0,
    refetchOnWindowFocus: true,
    retry: 1,
  })
}
