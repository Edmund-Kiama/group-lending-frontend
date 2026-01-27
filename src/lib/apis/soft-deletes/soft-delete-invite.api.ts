import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteInviteResponse {
  success: boolean
  message: string
}

const softDeleteInvite = async (inviteId: ObjectId): Promise<SoftDeleteInviteResponse> => {
  const { data } = await http.delete<SoftDeleteInviteResponse>(
    `/group-invite/soft-delete/${inviteId}`,
  )
  return data
}

export const useSoftDeleteInviteMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteInvite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invites'] })
    },
  })
}
