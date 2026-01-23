import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { AddMemberRequest, AddMemberResponse } from '@/lib/typings/index.typings'

const addMember = async (payload: AddMemberRequest): Promise<AddMemberResponse> => {
  const { data } = await http.post<AddMemberResponse>('/group/add-member', payload)
  return data
}

export const useAddMemberMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] })
      queryClient.invalidateQueries({ queryKey: ['memberships'] })
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}
