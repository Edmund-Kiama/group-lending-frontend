import type { ObjectId } from './base.typings'
import type { User } from './user-typings'
import type { Group } from './group-typings'
import type { Position } from './position-typings'
import type { Candidate } from './candidate-typings'

export interface Election {
  _id: ObjectId
  date_to: Date | string
  date_from: Date | string
  groupId: ObjectId | Group
  created_by: ObjectId | User
  positionCount?: number
  status?: 'active' | 'ended' | 'upcoming'
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface ElectionWithDetails extends Election {
  group?: Group
  created_by: User
  isCreator?: boolean
  positions?: PositionWithCandidates[]
  totalCandidates?: number
  totalVotes?: number
}

export interface PositionWithCandidates {
  _id: ObjectId
  position: string
  description?: string
  electionId: ObjectId | Election
  created_by: ObjectId | User
  candidates?: CandidateWithVotes[]
  totalCandidates?: number
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface CandidateWithVotes {
  _id: ObjectId
  userId: ObjectId | User
  positionId: ObjectId | Position
  electionId: ObjectId | Election
  nominated_by: ObjectId | User
  userDetails?: User
  nominatedByDetails?: User
  totalVotes?: number
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface ElectionListResponse {
  success: boolean
  data: Election[]
  message?: string
}

export interface ElectionResponse {
  success: boolean
  data: Election
  message?: string
}

export interface CreateElectionRequest {
  date_to: Date | string
  date_from: Date | string
  groupId: ObjectId
}

export interface ElectionResponseData {
  success: boolean
  data: Election
  message?: string
}

export interface ElectionWinner {
  userId: ObjectId | User
  candidateId: ObjectId
  totalVotes: number
}

export interface PositionResult {
  position: {
    _id: ObjectId
    position: string
    description?: string
  }
  candidates: Array<{
    candidateId: ObjectId
    userId: ObjectId | User
    nominatedBy?: ObjectId | User
    totalVotes: number
  }>
  totalVotes: number
  totalCandidates: number
}

export interface LeadershipAwarded {
  userId: ObjectId
  name?: string
  role: string
  groupId: ObjectId
  positionId?: ObjectId
}

export interface ElectionResultsSummary {
  totalPositions: number
  totalCandidates: number
  totalVotes: number
  positionsWithWinners: number
}

export interface EndElectionResponse {
  success: boolean
  message: string
  data?: {
    election: {
      _id: ObjectId
      date_from: Date | string
      date_to: Date | string
      groupId: ObjectId
      groupName?: string
      status: string
    }
    results: PositionResult[]
    winners: Array<{
      position: {
        _id: ObjectId
        position: string
      }
      winner: ElectionWinner
    }>
    leadershipAwarded: LeadershipAwarded[]
    summary: ElectionResultsSummary
  }
}

export interface ElectionResultsResponse {
  success: boolean
  data: {
    votes_by_candidate: Array<{
      total_votes: number
      candidate: {
        _id: string
        name: string
        nominated_by: {
          _id: string
          name: string
        }
      }
      position: {
        _id: string
        position: string
      }
    }>
    votes_by_position: Array<{
      position: {
        _id: string
        position: string
      }
      total_votes: number
    }>
  }
  message?: string
}
