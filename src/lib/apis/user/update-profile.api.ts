import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { User } from '@/lib/typings/index.typings'

// Edit profile form data (used by both API and components)
export interface EditProfileFormData {
  name: string
  avatar?: string
  bio?: string
  phone?: string
}

// Update profile request type
export interface UpdateProfileRequest {
  name?: string
  avatar?: string
  bio?: string
  phone?: string
  privacySettings?: {
    profileVisibility?: 'public' | 'members' | 'private'
    showOnlineStatus?: boolean
  }
  notificationPreferences?: {
    email?: boolean
    push?: boolean
    groupInvites?: boolean
    meetingReminders?: boolean
  }
  themePreferences?: {
    mode?: 'light' | 'dark' | 'system'
  }
}

// Update profile response type matching backend response
export interface UpdateProfileResponse {
  success: boolean
  data: User
  message?: string
}

// Update user profile
const updateUserProfile = async (
  profileData: UpdateProfileRequest,
): Promise<UpdateProfileResponse> => {
  const { data } = await http.put<UpdateProfileResponse>('/user/profile', profileData)
  return data
}

// Get current user's profile update mutation
export const useUpdateProfile = (options?: {
  onSuccess?: (data: UpdateProfileResponse) => void
  onError?: (error: any) => void
}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (profileData: UpdateProfileRequest) => updateUserProfile(profileData),
    onSuccess: (data) => {
      // Invalidate and refetch the user profile query
      queryClient.invalidateQueries({ queryKey: ['user', 'profile'] })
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
