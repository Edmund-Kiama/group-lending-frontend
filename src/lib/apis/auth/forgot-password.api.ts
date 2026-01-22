import { useMutation } from '@tanstack/vue-query'
import { http } from '../http'
import type { ForgotPasswordRequest, ForgotPasswordResponse } from '@/lib/typings/index.typings'

const forgotPassword = async (payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse> => {
  const { data } = await http.post<ForgotPasswordResponse>('/auth/forgot-password', payload)
  return data
}

export const useForgotPasswordMutation = () => {
  return useMutation({
    mutationFn: forgotPassword,
  })
}
