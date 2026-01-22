import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { CreateGroupRequest, GroupResponse, Group } from '@/lib/typings/index.typings'

const createGroup = async (payload: CreateGroupRequest): Promise<Group> => {
  const { data } = await http.post<GroupResponse>('/group', payload)
  return data.data
}

export const useCreateGroupMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] })
    },
  })
}
