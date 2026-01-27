import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { DeleteGroupResponse } from '@/lib/typings/index.typings'
import type { ObjectId } from '@/lib/typings/index.typings'

const deleteGroup = async (groupId: ObjectId): Promise<DeleteGroupResponse> => {
  const { data } = await http.delete<DeleteGroupResponse>(`/group/soft-delete/${groupId}`)
  return data
}

export const useDeleteGroupMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] })
      queryClient.invalidateQueries({ queryKey: ['memberships'] })
    },
  })
}
