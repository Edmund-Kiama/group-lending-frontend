import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { User } from '@/lib/typings/index.typings'

// Upload avatar response type matching backend response
export interface UploadAvatarResponse {
  success: boolean
  data: User
  message?: string
}

// Upload avatar request type
export interface UploadAvatarRequest {
  userId: string
  avatar: File
}

/**
 * Upload user avatar
 * Uses multipart/form-data for file upload
 */
const uploadUserAvatar = async (
  userId: string,
  avatarFile: File,
): Promise<UploadAvatarResponse> => {
  // Create FormData for file upload
  const formData = new FormData()
  formData.append('avatar', avatarFile)

  const { data } = await http.put<UploadAvatarResponse>(`/user/${userId}/image`, formData, {
    headers: {
      // Don't set Content-Type - let axios set it with boundary for FormData
      'Content-Type': undefined as any,
    },
  })
  return data
}

/**
 * Upload user avatar mutation
 */
export const useUploadAvatar = (options?: {
  onSuccess?: (data: UploadAvatarResponse) => void
  onError?: (error: any) => void
}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userId, avatar }: { userId: string; avatar: File }) =>
      uploadUserAvatar(userId, avatar),
    onSuccess: (data) => {
      // Invalidate and refetch user-related queries
      queryClient.invalidateQueries({ queryKey: ['user', 'profile'] })
      queryClient.invalidateQueries({ queryKey: ['user', 'me'] })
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
