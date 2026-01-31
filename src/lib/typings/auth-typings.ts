// ============================================
// Auth Types (from backend auth controller)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'

export interface AuthData {
  token: string
  user: User
}

export interface AuthResponse {
  success: boolean
  data: AuthData
  message?: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface SignUpRequest {
  name: string
  email: string
  password: string
}

export interface AdminSignUpRequest {
  name: string
  email: string
  password: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ForgotPasswordResponse {
  success: boolean
  message: string
}

export interface ResetPasswordRequest {
  password: string
}

export interface ResetPasswordResponse {
  success: boolean
  message: string
}
