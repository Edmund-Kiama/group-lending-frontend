import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { Group } from '@/lib/typings/index.typings'

// Update group details request type
export interface UpdateGroupDetailsRequest {
  name?: string
  description?: string
}

// Update group details response type matching backend response
export interface UpdateGroupDetailsResponse {
  success: boolean
  data: Group
  message?: string
}

/**
 * Update group details
 * Uses JSON for text-only updates
 */
const updateGroupDetails = async (
  groupId: string,
  details: UpdateGroupDetailsRequest,
): Promise<UpdateGroupDetailsResponse> => {
  const { data } = await http.put<UpdateGroupDetailsResponse>(
    `/group/${groupId}/group-details`,
    details,
  )
  return data
}

/**
 * Update group details mutation
 */
export const useUpdateGroupDetails = (options?: {
  onSuccess?: (data: UpdateGroupDetailsResponse) => void
  onError?: (error: any) => void
}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ groupId, details }: { groupId: string; details: UpdateGroupDetailsRequest }) =>
      updateGroupDetails(groupId, details),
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

// Named export for the update function (without mutation hook)
export { updateGroupDetails }
