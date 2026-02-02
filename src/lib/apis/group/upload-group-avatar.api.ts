import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { Group } from '@/lib/typings/index.typings'

// Upload group avatar response type matching backend response
export interface UploadGroupAvatarResponse {
  success: boolean
  data: Group
  message?: string
}

// Upload group avatar request type
export interface UploadGroupAvatarRequest {
  groupId: string
  avatar: File
}

/**
 * Upload group avatar
 * Uses multipart/form-data for file upload
 */
const uploadGroupAvatar = async (
  groupId: string,
  avatarFile: File,
): Promise<UploadGroupAvatarResponse> => {
  // Create FormData for file upload
  const formData = new FormData()
  formData.append('avatar', avatarFile)

  const { data } = await http.put<UploadGroupAvatarResponse>(
    `/group/${groupId}/group-details`,
    formData,
    {
      headers: {
        // Don't set Content-Type - let axios set it with boundary for FormData
        'Content-Type': undefined as any,
      },
    },
  )
  return data
}

/**
 * Upload group avatar mutation
 */
export const useUploadGroupAvatar = (options?: {
  onSuccess?: (data: UploadGroupAvatarResponse) => void
  onError?: (error: any) => void
}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ groupId, avatar }: { groupId: string; avatar: File }) =>
      uploadGroupAvatar(groupId, avatar),
    onSuccess: (data) => {
      // Invalidate and refetch group-related queries
      queryClient.invalidateQueries({ queryKey: ['group'] })
      queryClient.invalidateQueries({ queryKey: ['groups'] })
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

// Named export for the upload function (without mutation hook)
export { uploadGroupAvatar }
