// ============================================
// Candidate Types (from backend Candidate model)
// ============================================

import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Position } from './position-typings'
import type { Election } from './election-typings'

export interface Candidate {
  _id: ObjectId
  userId: ObjectId | User
  positionId: ObjectId | Position
  electionId: ObjectId | Election
  nominated_by: ObjectId | User
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Candidate with populated fields for display
export interface CandidateWithDetails extends Candidate {
  userDetails?: User
  positionDetails?: Position
  electionDetails?: Election
  nominatedByDetails?: User
  totalVotes?: number
  hasUserVoted?: boolean
}

// ============================================
// Candidate API Response Types
// ============================================

export interface CandidateListResponse {
  success: boolean
  data: Candidate[]
  message?: string
}

export interface CandidateResponse {
  success: boolean
  data: Candidate
  message?: string
}

export interface NominateCandidateRequest {
  userId: ObjectId
  positionId: ObjectId
  electionId: ObjectId
}
