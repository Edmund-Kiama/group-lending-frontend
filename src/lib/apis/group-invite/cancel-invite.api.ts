import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { CancelInviteResponse, ObjectId } from '@/lib/typings/index.typings'

const cancelInvite = async (inviteId: ObjectId): Promise<CancelInviteResponse> => {
  const { data } = await http.delete<CancelInviteResponse>(`/group-invite/${inviteId}`)
  return data
}

export const cancelInviteApi = cancelInvite

export const useCancelInviteMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: cancelInvite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invites'] })
    },
  })
}
