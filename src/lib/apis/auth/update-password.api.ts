import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'

// Update password request type
export interface UpdatePasswordRequest {
  currentPassword: string
  newPassword: string
}

// Update password response type
export interface UpdatePasswordResponse {
  success: boolean
  message: string
}

// Update user password
const updateUserPassword = async (
  passwordData: UpdatePasswordRequest,
): Promise<UpdatePasswordResponse> => {
  const { data } = await http.put<UpdatePasswordResponse>('/auth/update-password', passwordData)
  return data
}

// Get current user's password update mutation
export const useUpdatePassword = (options?: {
  onSuccess?: (data: UpdatePasswordResponse) => void
  onError?: (error: any) => void
}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (passwordData: UpdatePasswordRequest) => updateUserPassword(passwordData),
    onSuccess: (data) => {
      // Clear any cached user data
      queryClient.invalidateQueries({ queryKey: ['user'] })
      if (options?.onSuccess) {
        options.onSuccess(data)
      }
    },
    onError: (error: any) => {
      if (options?.onError) {
        options.onError(error)
      }
    },
  })
}
