import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteGroupResponse {
  success: boolean
  message: string
}

const softDeleteGroup = async (groupId: ObjectId): Promise<SoftDeleteGroupResponse> => {
  const { data } = await http.delete<SoftDeleteGroupResponse>(`/group/soft-delete/${groupId}`)
  return data
}

export const useSoftDeleteGroupMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] })
      queryClient.invalidateQueries({ queryKey: ['memberships'] })
    },
  })
}
