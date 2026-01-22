import { useMutation } from '@tanstack/vue-query'
import { http } from '../http'
import type { LoginRequest, AuthResponse } from '@/lib/typings/index.typings'

const login = async (payload: LoginRequest): Promise<AuthResponse> => {
  const { data } = await http.post<AuthResponse>('/auth/log-in', payload)
  return data
}

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: login,
  })
}
