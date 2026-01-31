// ============================================
// User Types (from backend User model)
// ============================================

import type { ObjectId } from './base.typings'

export interface User {
  _id: ObjectId
  name: string
  avatar?: string
  email?: string
  status?: 'online' | 'offline' | 'away'
  role?: 'admin' | 'member'
  bio?: string
  phone?: string
  isVerified?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Current User Context
export interface CurrentUser {
  _id: ObjectId
  name: string
  avatar: string
  email: string
  status: 'online' | 'offline' | 'away'
  role: 'member' | 'admin'
}
