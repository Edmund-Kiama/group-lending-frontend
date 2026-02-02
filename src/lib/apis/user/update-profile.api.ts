import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { User } from '@/lib/typings/index.typings'

// Edit profile form data (used by both API and components)
export interface EditProfileFormData {
  name?: string
  avatar?: string | File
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

// Update profile request type for JSON (text-only updates)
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

/**
 * Check if the payload contains a File (avatar upload)
 */
const hasFile = (data: EditProfileFormData): boolean => {
  return data.avatar instanceof File
}

/**
 * Update user profile with FormData (for avatar file upload with optional text fields)
 */
const updateUserProfileWithFormData = async (
  profileData: EditProfileFormData,
): Promise<UpdateProfileResponse> => {
  const formData = new FormData()

  // Add text fields
  if (profileData.name) formData.append('name', profileData.name)
  if (profileData.bio) formData.append('bio', profileData.bio)
  if (profileData.phone) formData.append('phone', profileData.phone)

  // Add privacy settings if present
  if (profileData.privacySettings) {
    formData.append('privacySettings', JSON.stringify(profileData.privacySettings))
  }

  // Add notification preferences if present
  if (profileData.notificationPreferences) {
    formData.append('notificationPreferences', JSON.stringify(profileData.notificationPreferences))
  }

  // Add theme preferences if present
  if (profileData.themePreferences) {
    formData.append('themePreferences', JSON.stringify(profileData.themePreferences))
  }

  // Add avatar file if it exists and is a File
  if (profileData.avatar instanceof File) {
    formData.append('avatar', profileData.avatar)
  }

  const { data } = await http.put<UpdateProfileResponse>('/user/profile', formData, {
    headers: {
      // Don't set Content-Type - let axios set it with boundary for FormData
      'Content-Type': undefined as any,
    },
  })
  return data
}

/**
 * Update user profile with JSON (for text-only updates)
 */
const updateUserProfileWithJson = async (
  profileData: UpdateProfileRequest,
): Promise<UpdateProfileResponse> => {
  const { data } = await http.put<UpdateProfileResponse>('/user/profile', profileData)
  return data
}

/**
 * Main update profile function - detects payload type and uses appropriate method
 * Auto-detects if payload contains a File and switches to FormData
 */
const updateUserProfile = async (
  profileData: EditProfileFormData | UpdateProfileRequest,
): Promise<UpdateProfileResponse> => {
  // Check if we need to use FormData (for file uploads)
  if (hasFile(profileData as EditProfileFormData)) {
    return updateUserProfileWithFormData(profileData as EditProfileFormData)
  }
  // Otherwise use JSON
  return updateUserProfileWithJson(profileData as UpdateProfileRequest)
}

/**
 * Alternative: Direct FormData upload for avatar + text fields
 * Use this when you already have a FormData object constructed
 */
export const updateUserProfileWithAvatar = async (
  formData: FormData,
): Promise<UpdateProfileResponse> => {
  const { data } = await http.put<UpdateProfileResponse>('/user/profile', formData, {
    headers: {
      'Content-Type': undefined as any,
    },
  })
  return data
}

// Get current user's profile update mutation
export const useUpdateProfile = (options?: {
  onSuccess?: (data: UpdateProfileResponse) => void
  onError?: (error: any) => void
}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (profileData: EditProfileFormData | UpdateProfileRequest) =>
      updateUserProfile(profileData),
    onSuccess: (data) => {
      // Invalidate and refetch the user profile query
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

// Named export for the update function (without mutation hook)
export { updateUserProfile }

