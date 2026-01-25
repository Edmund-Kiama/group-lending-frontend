import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { CreateInviteRequest, InviteResponse, GroupInvite } from '@/lib/typings/index.typings'

const createInvite = async (payload: CreateInviteRequest): Promise<GroupInvite> => {
  const { data } = await http.post<InviteResponse>('/group-invite', payload)
  return data.data
}

export const createInviteApi = createInvite

export const useCreateInviteMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createInvite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invites'] })
    },
  })
}
