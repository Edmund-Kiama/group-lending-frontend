import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  InviteResponseRequest,
  InviteResponse,
  GroupInvite,
} from '@/lib/typings/index.typings'

const inviteResponse = async (payload: InviteResponseRequest): Promise<GroupInvite> => {
  const { data } = await http.post<InviteResponse>('/group-invite/response', payload)
  return data.data
}

export const respondToInvite = inviteResponse

export const useInviteResponseMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: inviteResponse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invites'] })
    },
  })
}
