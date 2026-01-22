import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { LeaveGroupResponse } from '@/lib/typings/index.typings'
import type { ObjectId } from '@/lib/typings/index.typings'

const leaveGroup = async (groupId: ObjectId): Promise<LeaveGroupResponse> => {
  const { data } = await http.post<LeaveGroupResponse>(`/group/${groupId}/leave`)
  return data
}

export const useLeaveGroupMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: leaveGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] })
      queryClient.invalidateQueries({ queryKey: ['memberships'] })
    },
  })
}
