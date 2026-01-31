// ============================================
// Vote Types (from backend Vote model)
// ============================================

import type { ObjectId } from './base.typings'
import type { Election } from './election-typings'
import type { Position } from './position-typings'
import type { Candidate } from './candidate-typings'

export interface Vote {
  _id: ObjectId
  electionId: ObjectId | Election
  candidateId: ObjectId | Candidate
  positionId: ObjectId | Position
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Vote with populated fields for display
export interface VoteWithDetails extends Vote {
  electionDetails?: Election
  candidateDetails?: Candidate
  positionDetails?: Position
}

// ============================================
// Vote API Response Types
// ============================================

export interface VoteRequest {
  electionId: ObjectId
  candidateId: ObjectId
  positionId: ObjectId
}

export interface VoteResponse {
  success: boolean
  data: Vote
  message?: string
}

export interface VotesByCandidateResponse {
  success: boolean
  data: {
    candidate: {
      _id: ObjectId
      name: string
      nominated_by: {
        _id: ObjectId
        name: string
      }
    }
    position: {
      _id: ObjectId
      position: string
    }
    total_votes: number
  }
  message?: string
}
