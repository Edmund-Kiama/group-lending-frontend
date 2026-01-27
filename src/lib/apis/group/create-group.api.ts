import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { CreateGroupRequest, GroupResponse, Group } from '@/lib/typings/index.typings'

const createGroup = async (payload: CreateGroupRequest): Promise<GroupResponse> => {
  const { data } = await http.post<GroupResponse>('/group', payload)
  return data
}

export const useCreateGroupMutation = (options?: {
  onSuccess?: (data: GroupResponse) => void
  onError?: (error: any) => void
}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createGroup,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['groups'] })
      options?.onSuccess?.(data)
    },
    onError: (error) => {
      options?.onError?.(error)
    },
  })
}
