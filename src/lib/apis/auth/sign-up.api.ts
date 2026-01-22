import { useMutation } from '@tanstack/vue-query'
import { http } from '../http'
import type { SignUpRequest, AuthResponse } from '@/lib/typings/index.typings'

const signUp = async (payload: SignUpRequest): Promise<AuthResponse> => {
  const { data } = await http.post<AuthResponse>('/auth/sign-up', payload)
  return data
}

export const useSignUpMutation = () => {
  return useMutation({
    mutationFn: signUp,
  })
}
