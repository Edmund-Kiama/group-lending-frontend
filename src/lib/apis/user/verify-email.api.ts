import { http } from '../http'

// Email verification response type
export interface EmailVerificationResponse {
  success: boolean
  message: string
}

// Verify email with token
const verifyEmail = async (token: string, userId: string): Promise<EmailVerificationResponse> => {
  const { data } = await http.post<EmailVerificationResponse>('/auth/verify/email', {
    token,
    userId,
  })
  return data
}

export { verifyEmail }
