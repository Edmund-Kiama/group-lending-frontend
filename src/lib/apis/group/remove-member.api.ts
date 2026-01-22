import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { RemoveMemberResponse, ObjectId } from '@/lib/typings/index.typings'

const removeMember = async (groupId: ObjectId, userId: ObjectId): Promise<RemoveMemberResponse> => {
  const { data } = await http.delete<RemoveMemberResponse>(`/group/${groupId}/members/${userId}`)
  return data
}

export const useRemoveMemberMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ groupId, userId }: { groupId: ObjectId; userId: ObjectId }) =>
      removeMember(groupId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] })
      queryClient.invalidateQueries({ queryKey: ['memberships'] })
    },
  })
}
