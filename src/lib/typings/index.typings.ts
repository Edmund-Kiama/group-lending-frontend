// ============================================
// Base Types matching Backend Mongoose Models
// ============================================

// MongoDB ObjectId type alias
export type ObjectId = string

// User reference type (from backend User model)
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

// Group reference type (from backend Group model)
export interface Group {
  _id: ObjectId
  name: string
  avatar?: string
  description?: string
  createdBy: ObjectId | User
  memberCount?: number
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Group with comprehensive details for display
export interface GroupWithDetails {
  _id: ObjectId
  name: string
  avatar?: string
  description?: string
  createdBy: User
  createdAt: Date | string
  updatedAt?: Date | string
  memberCount: number
  members: GroupMemberWithUser[]
  isCreator: boolean
  isMember: boolean
}

// Group member with user details
export interface GroupMemberWithUser {
  _id: ObjectId
  user: User
  role: 'admin' | 'member'
  joinedAt: Date | string
}

// ============================================
// Chat Model Types (matching new backend schema)
// ============================================

export interface Chat {
  _id: ObjectId
  type: 'direct' | 'group'
  groupId?: ObjectId | Group // Only for group chats
  lastMessageId?: ObjectId | null
  createdAt: Date | string
  updatedAt: Date | string
}

// Chat with populated fields for frontend display
export interface ChatWithDetails extends Chat {
  group?: Group // Populated group info (for group chats)
  participants?: Array<{
    userId: ObjectId | User
    joinedAt: Date | string
    unreadCount: number
  }>
  lastMessage?: MessagePreview
  unreadCount?: number
}

// Preview of the last message in a chat
export interface MessagePreview {
  id: ObjectId
  content?: string // Text content
  type: 'text' | 'image' | 'file' | 'voice'
  senderId: ObjectId | User
  createdAt: Date | string
}

// ============================================
// ChatParticipant Model Types (matching backend schema)
// ============================================

export interface ChatParticipant {
  _id: ObjectId
  conversationId: ObjectId | Chat
  userId: ObjectId | User
  unreadCount: number
  lastReadMessageId?: ObjectId | Message | null
  joinedAt: Date | string
  leftAt?: Date | string | null
}

// ============================================
// Message Model Types (matching new backend schema)
// ============================================

export interface Message {
  _id?: ObjectId
  conversationId: ObjectId | Chat
  senderId: ObjectId | User
  type: 'text' | 'image' | 'file' | 'voice'
  text?: string | null
  mediaUrl?: string | null
  isDeleted?: boolean
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Message with sender details for frontend display
export interface MessageWithDetails extends Message {
  senderDetails?: User
  isOwnMessage?: boolean
}

// ============================================
// Group Member Types (from backend GroupMember model)
// ============================================

export interface GroupMember {
  _id: ObjectId
  userId: ObjectId | User
  groupId: ObjectId | Group
  joinedAt: Date | string
  role?: 'admin' | 'member'
}

// ============================================
// Chat/Conversation Types (UI display types)
// ============================================

export interface ChatMember {
  _id: ObjectId
  name: string
  avatar?: string
  role?: 'admin' | 'member' | 'moderator'
  status?: 'online' | 'offline' | 'away'
  joinedAt?: Date | string
}

// UI Chat type for display purposes (derived from backend Chat model)
export interface UIChat {
  _id: ObjectId
  groupId?: ObjectId | Group
  name: string // Display name (from Group or participant name)
  avatar: string // Group avatar URL or user avatar
  type: 'group' | 'direct'
  members?: ChatMember[] // Group members or participant info
  lastMessage?: {
    id: ObjectId
    content?: string // Text content
    type: 'text' | 'image' | 'file' | 'voice'
    senderId: ObjectId | User
    sender_name?: string
    createdAt: Date | string
  }
  lastMessageContent?: string // Preview text
  lastMessageTime?: string // Formatted time
  unreadCount?: number // Unread messages count
  isOnline?: boolean // Online status (for direct chats)
  createdAt?: Date | string
  updatedAt?: Date | string
}

// ============================================
// Notification Types (from backend Notification model)
// ============================================

export interface Notification {
  _id: ObjectId
  userId: ObjectId | User
  type:
    | 'GROUP_CREATED'
    | 'GROUP_MEMBER_ADDED'
    | 'GROUP_INVITE_CREATED'
    | 'GROUP_INVITE_DECLINED'
    | 'GROUP_INVITE_ACCEPTED'
    | 'GROUP_MEETING_CREATED'
    | 'GROUP_MEETING_INVITATION'
    | 'GROUP_MEETING_ACCEPTED'
    | 'GROUP_MEETING_DECLINED'
    | 'POSITION_CREATED'
    | 'POSITION_DELETED'
    | 'ELECTION_CREATED'
    | 'ELECTION_DELETED'
    | 'CANDIDATE_NOMINATED'
    | 'USER_CREATION'
    | 'ADMIN_CREATION'
  message: string
  metadata?: {
    groupId?: ObjectId | Group
    meetingId?: ObjectId
    inviteId?: ObjectId
    positionId?: ObjectId
    electionId?: ObjectId
  }
  isRead: boolean
  createdAt?: Date | string
}

// ============================================
// Typing Indicator Types
// ============================================

export interface TypingIndicator {
  userId: ObjectId | User
  groupId: ObjectId | Group
  isTyping: boolean
}

// ============================================
// API Response Types (legacy - kept for compatibility)
// ============================================

export interface ChatMessagesResponse {
  success: boolean
  data: Message[]
  conversationId: ObjectId
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// ============================================
// Current User Context
// ============================================

export interface CurrentUser {
  _id: ObjectId
  name: string
  avatar: string
  email: string
  status: 'online' | 'offline' | 'away'
  role: 'member' | 'admin'
}

// ============================================
// Group Meeting Types (from backend GroupMeeting model)
// ============================================

export interface MeetingInvitedUser {
  userId: ObjectId | User
  status: 'pending' | 'accepted' | 'declined'
}

export interface MeetingTime {
  from: Date | string
  to: Date | string
}

export interface GroupMeeting {
  _id: ObjectId
  location: string
  created_by: ObjectId | User
  invited: MeetingInvitedUser[]
  groupId: ObjectId | Group
  time: MeetingTime
  notes?: string
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Meeting with populated fields for display
export interface MeetingWithDetails extends GroupMeeting {
  groupDetails?: Group
  created_by: User
  invitedUsers?: Array<{
    userId: User
    status: 'pending' | 'accepted' | 'declined'
  }>
  isCreator?: boolean
  userResponse?: 'pending' | 'accepted' | 'declined'
  responseCounts?: {
    accepted: number
    declined: number
    pending: number
  }
}

// ============================================
// Meeting API Response Types
// ============================================

export interface MeetingListResponse {
  success: boolean
  data: GroupMeeting[]
  message?: string
}

export interface MeetingResponse {
  success: boolean
  data: GroupMeeting
  message?: string
}

export interface CreateMeetingRequest {
  location: string
  groupId: ObjectId
  time: MeetingTime
  invited?: ObjectId[] // Array of user IDs, empty = all group members
  notes?: string
}

export interface MeetingResponseRequest {
  meetingId: ObjectId
  status: 'accepted' | 'declined'
}

export interface MeetingResponseResponse {
  success: boolean
  data: GroupMeeting
  message?: string
}

// ============================================
// Group Invite Types (from backend GroupInvite model)
// ============================================

export interface GroupInvite {
  _id: ObjectId
  senderId: ObjectId | User
  receiverId: ObjectId | User
  groupId: ObjectId | Group
  status: 'pending' | 'accepted' | 'declined'
  message?: string
  createdAt?: Date | string
  updatedAt?: Date | string
}

// Invite with populated fields for display
export interface InviteWithDetails extends GroupInvite {
  senderDetails?: User
  receiverDetails?: User
  groupDetails?: Group
  isIncoming?: boolean // true if current user is receiver
  isOutgoing?: boolean // true if current user is sender
}

// ============================================
// Invite API Response Types
// ============================================

export interface InviteListResponse {
  success: boolean
  data: GroupInvite[]
  message?: string
}

export interface InviteResponse {
  success: boolean
  data: GroupInvite
  message?: string
}

export interface CreateInviteRequest {
  receiverId: ObjectId
  groupId: ObjectId
  message?: string
}

export interface InviteResponseRequest {
  groupInviteId: ObjectId
  status: 'accepted' | 'declined'
}

export interface InviteResponseResponse {
  success: boolean
  data: GroupInvite
  message?: string
}

// ============================================
// Election Types (from backend Election model)
// ============================================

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

// Election with populated fields for display
export interface ElectionWithDetails extends Election {
  group?: Group
  created_by: User
  isCreator?: boolean
  positions?: PositionWithCandidates[]
  totalCandidates?: number
  totalVotes?: number
}

// Position with candidates and vote counts (from enhanced getElectionById API)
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

// Candidate with vote count (from enhanced getElectionById API)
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

// ============================================
// Position Types (from backend Position model)
// ============================================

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
// Candidate Types (from backend Candidate model)
// ============================================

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
// Vote Types (from backend Vote model)
// ============================================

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
// Election API Response Types
// ============================================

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

// ============================================
// Group API Response Types
// ============================================

export interface GroupResponse {
  success: boolean
  data: Group
  message?: string
}

export interface GroupDetailsResponse {
  success: boolean
  data: GroupWithDetails
  message?: string
}

export interface GroupListResponse {
  success: boolean
  data: Group[]
  message?: string
}

export interface CreateGroupRequest {
  name: string
  description: string
}

export interface AddMemberRequest {
  users: ObjectId[]
  groupId: ObjectId
}

export interface GroupMembersResponse {
  success: boolean
  data: GroupMemberWithUser[]
  message?: string
}

export interface LeaveGroupResponse {
  success: boolean
  message: string
}

export interface DeleteGroupResponse {
  success: boolean
  message: string
}

// ============================================
// Auth Types (from backend auth controller)
// ============================================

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

// ============================================
// User API Response Types (from backend user controller)
// ============================================

export interface UserListResponse {
  success: boolean
  data: User[]
  message?: string
}

export interface UserResponse {
  success: boolean
  data: User
  message?: string
}

export interface UserMembershipResponse {
  success: boolean
  data: Array<{
    _id: ObjectId
    userId: ObjectId
    groupId: ObjectId
    joinedAt: Date | string
    role?: 'admin' | 'member'
    group?: Group
  }>
  message?: string
}

export interface DeleteUserResponse {
  success: boolean
  message: string
}

// ============================================
// Group API Additional Types (from backend group controller)
// ============================================

export interface AddMemberResponse {
  success: boolean
  message: string
  addedCount: number
  skippedCount: number
}

export interface UserGroupMembership {
  _id: ObjectId
  userId: ObjectId
  groupId: ObjectId
  joinedAt: Date | string
  role?: 'admin' | 'member'
  group: {
    _id: ObjectId
    name: string
    description?: string
    memberCount: number
  }
}

export interface UserGroupMembershipResponse {
  success: boolean
  data: UserGroupMembership[]
  message?: string
}

export interface MembershipByUser {
  _id: ObjectId
  user: {
    id: ObjectId
    name: string
    email: string
    role?: string
  }
  group: {
    id: ObjectId
    name: string
    description?: string
    created_by: ObjectId
    memberCount: number
  }
}

export interface MembershipsByUserResponse {
  success: boolean
  data: MembershipByUser[]
  message?: string
}

export interface MembershipByCreator {
  membershipId: ObjectId
  user: {
    id: ObjectId
    name: string
    email: string
    role?: string
  }
  group: {
    id: ObjectId
    name: string
    description?: string
    created_by: ObjectId
    memberCount: number
  }
}

export interface MembershipsByCreatorResponse {
  success: boolean
  data: MembershipByCreator[]
  message?: string
}

export interface RemoveMemberResponse {
  success: boolean
  message: string
}

// ============================================
// Chat API Types (from new backend chat controller)
// ============================================

export interface CreateChatRequest {
  type: 'direct' | 'group'
  groupId?: ObjectId
  participantIds?: ObjectId[]
}

export interface CreateChatResponse {
  success: boolean
  data: Chat
  message?: string
}

export interface ChatListResponse {
  success: boolean
  data: UIChat[]
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface GetChatByIdResponse {
  success: boolean
  data: UIChat
  message?: string
}

export interface DeleteChatResponse {
  success: boolean
  message: string
}

export interface AddParticipantRequest {
  userId: ObjectId
}

export interface AddParticipantResponse {
  success: boolean
  message: string
}

// ============================================
// Message API Types (from new backend message controller)
// ============================================

export interface SendMessageRequest {
  conversationId?: ObjectId
  recipientId?: ObjectId
  type?: 'text' | 'image' | 'file' | 'voice'
  text?: string
  mediaUrl?: string
}

export interface SendMessageResponse {
  success: boolean
  data: Message
  message?: string
}

export interface GetMessagesResponse {
  success: boolean
  data: MessageWithDetails[]
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface MarkMessagesAsReadResponse {
  success: boolean
  message: string
}

export interface GetUnreadCountResponse {
  success: boolean
  data: {
    unreadCount: number
    lastReadMessageId?: ObjectId
  }
}

export interface SearchMessagesResponse {
  success: boolean
  data: MessageWithDetails[]
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// ============================================
// Notification API Types (from backend notification controller)
// ============================================

export interface NotificationListResponse {
  success: boolean
  data: Notification[]
  message?: string
}

export interface UserNotificationsResponse {
  success: boolean
  data: Notification[]
  message?: string
}

export interface MarkAsReadResponse {
  success: boolean
  data: Notification
  message?: string
}

export interface NotificationsByGroupResponse {
  success: boolean
  data: Notification[]
  message?: string
}

export interface NotificationsByMeetingResponse {
  success: boolean
  data: Notification[]
  message?: string
}

export interface NotificationsByInviteResponse {
  success: boolean
  data: Notification[]
  message?: string
}

// ============================================
// Election API Types (from backend election controller)
// ============================================

export interface EndElectionResponse {
  success: boolean
  message: string
}

// ============================================
// Group Invite API Types (from backend group-invite controller)
// ============================================

export interface InvitesSentResponse {
  success: boolean
  data: InviteWithDetails[]
  message?: string
}

export interface InvitesReceivedResponse {
  success: boolean
  data: InviteWithDetails[]
  message?: string
}

export interface CancelInviteResponse {
  success: boolean
  message: string
}

// ============================================
// Position API Types (from backend position controller)
// ============================================

export interface DeletePositionResponse {
  success: boolean
  message: string
}

export interface PositionCandidatesResponse {
  success: boolean
  data: CandidateWithDetails[]
  message?: string
}

// ============================================
// Vote API Types (from backend vote controller)
// ============================================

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
