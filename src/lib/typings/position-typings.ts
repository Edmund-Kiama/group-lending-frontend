// ============================================
// Position Types (from backend Position model)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Election } from './election-typings'
import type { CandidateWithDetails } from './candidate-typings'

export interface Position {
  _id: ObjectId
  position: string
  description?: string
  electionId: ObjectId | Election
  created_by: ObjectId | User
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Position with populated fields for display
export interface PositionWithDetails extends Position {
  electionDetails?: Election
  creatorDetails?: User
  candidates?: CandidateWithDetails[]
  totalCandidates?: number
}

// ============================================
// Position API Response Types
// ============================================

export interface PositionListResponse {
  success: boolean
  data: Position[]
  message?: string
}

export interface PositionResponse {
  success: boolean
  data: Position
  message?: string
}

export interface CreatePositionRequest {
  position: string
  description?: string
  electionId: ObjectId
}

export interface DeletePositionResponse {
  success: boolean
  message: string
}

export interface PositionCandidatesResponse {
  success: boolean
  data: CandidateWithDetails[]
  message?: string
}
