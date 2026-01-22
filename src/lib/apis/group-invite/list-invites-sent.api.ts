import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { InviteWithDetails, ObjectId } from '@/lib/typings/index.typings'

interface InvitesSentResponse {
  success: boolean
  data: InviteWithDetails[]
  message?: string
}

const fetchInvitesSent = async (senderId: ObjectId): Promise<InviteWithDetails[]> => {
  const { data } = await http.get<InvitesSentResponse>(`/group-invite/sender/${senderId}`)
  return data.data
}

export const useInvitesSent = (senderId: ObjectId) => {
  return useQuery({
    queryKey: ['invites', 'sent', senderId],
    queryFn: () => fetchInvitesSent(senderId),
    enabled: !!senderId,
  })
}
