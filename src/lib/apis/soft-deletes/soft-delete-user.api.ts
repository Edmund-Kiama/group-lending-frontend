import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteUserResponse {
  success: boolean
  message: string
}

const softDeleteUser = async (userId: ObjectId): Promise<SoftDeleteUserResponse> => {
  const { data } = await http.delete<SoftDeleteUserResponse>(`/user/soft-delete/${userId}`)
  return data
}

export const useSoftDeleteUserMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}
