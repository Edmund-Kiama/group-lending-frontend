import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { InviteWithDetails, ObjectId } from '@/lib/typings/index.typings'

interface InvitesReceivedResponse {
  success: boolean
  data: InviteWithDetails[]
  message?: string
}

const fetchInvitesReceived = async (receiverId: ObjectId): Promise<InviteWithDetails[]> => {
  const { data } = await http.get<InvitesReceivedResponse>(`/group-invite/receiver/${receiverId}`)
  return data.data
}

export const useInvitesReceived = (receiverId: ObjectId) => {
  return useQuery({
    queryKey: ['invites', 'received', receiverId],
    queryFn: () => fetchInvitesReceived(receiverId),
    enabled: !!receiverId,
  })
}
