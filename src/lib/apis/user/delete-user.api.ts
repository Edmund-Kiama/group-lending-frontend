import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { DeleteUserResponse } from '@/lib/typings/index.typings'
import type { ObjectId } from '@/lib/typings/index.typings'

const deleteUser = async (userId: ObjectId): Promise<DeleteUserResponse> => {
  const { data } = await http.delete<DeleteUserResponse>(`/user/soft-delete/${userId}`)
  return data
}

export const useDeleteUserMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}
