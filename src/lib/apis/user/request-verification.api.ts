import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'

// Verification request response type
export interface VerificationResponse {
  success: boolean
  message: string
}

// Request verification email
const requestVerification = async (): Promise<VerificationResponse> => {
  const { data } = await http.post<VerificationResponse>('/user/verify/request')
  return data
}

// Hook to request verification email
export const useRequestVerification = (options?: {
  onSuccess?: (data: VerificationResponse) => void
  onError?: (error: any) => void
}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: requestVerification,
    onSuccess: (data) => {
      // Optionally invalidate user profile query to refresh verification status
      queryClient.invalidateQueries({ queryKey: ['user', 'profile'] })
      options?.onSuccess?.(data)
    },
    onError: (error) => {
      options?.onError?.(error)
    },
  })
}
