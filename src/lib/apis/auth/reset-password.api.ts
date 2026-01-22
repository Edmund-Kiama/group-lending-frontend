import { useMutation } from '@tanstack/vue-query'
import { http } from '../http'
import type { ResetPasswordRequest, ResetPasswordResponse } from '@/lib/typings/index.typings'

const resetPassword = async (
  token: string,
  payload: ResetPasswordRequest,
): Promise<ResetPasswordResponse> => {
  const { data } = await http.post<ResetPasswordResponse>(`/auth/reset-password/${token}`, payload)
  return data
}

export const useResetPasswordMutation = (token: string) => {
  return useMutation({
    mutationFn: (payload: ResetPasswordRequest) => resetPassword(token, payload),
  })
}
