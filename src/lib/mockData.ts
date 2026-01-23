// Mock Data Service - simulating backend API responses
// Uses types from backend models via frontend typings

import type {
  User,
  Group,
  UIChat,
  Message,
  MessageWithDetails,
  ChatMember,
  CurrentUser,
  ChatParticipant,
} from './typings/index.typings'

// Mock Current User (matches CurrentUser interface)
export const currentUser: CurrentUser = {
  _id: 'user_current',
  name: 'John Doe',
  avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random',
  email: 'john@example.com',
  status: 'online',
  role: 'member',
}

// Mock Users (matching User model)
export const mockUsers: User[] = [
  {
    _id: 'user_1',
    name: 'Alice Johnson',
    avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=7c3aed&color=fff',
    email: 'alice@example.com',
    status: 'online',
    role: 'member',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'user_2',
    name: 'Bob Smith',
    avatar: 'https://ui-avatars.com/api/?name=Bob+Smith&background=059669&color=fff',
    email: 'bob@example.com',
    status: 'online',
    role: 'member',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'user_3',
    name: 'Carol White',
    avatar: 'https://ui-avatars.com/api/?name=Carol+White&background=dc2626&color=fff',
    email: 'carol@example.com',
    status: 'away',
    role: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'user_4',
    name: 'David Brown',
    avatar: 'https://ui-avatars.com/api/?name=David+Brown&background=ea580c&color=fff',
    email: 'david@example.com',
    status: 'offline',
    role: 'member',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'user_5',
    name: 'Emma Davis',
    avatar: 'https://ui-avatars.com/api/?name=Emma+Davis&background=2563eb&color=fff',
    email: 'emma@example.com',
    status: 'online',
    role: 'member',
    createdAt: new Date().toISOString(),
  },
]

// Helper function to get user by ID
const getUserById = (id: string): User | undefined => {
  return mockUsers.find((u) => u._id === id)
}

// Mock Groups (matching Group model)
export const mockGroups: Group[] = [
  {
    _id: 'group_1',
    name: 'Family Group',
    avatar: 'https://ui-avatars.com/api/?name=Family&background=10b981&color=fff',
    description: 'Family updates and announcements',
    createdBy: 'user_1',
    memberCount: 5,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'group_2',
    name: 'Project Team Alpha',
    avatar: 'https://ui-avatars.com/api/?name=Project&background=6366f1&color=fff',
    description: 'Development team discussions',
    createdBy: 'user_2',
    memberCount: 8,
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'group_3',
    name: 'Weekend Hangout',
    avatar: 'https://ui-avatars.com/api/?name=Weekend&background=f59e0b&color=fff',
    description: 'Planning our weekend activities',
    createdBy: 'user_3',
    memberCount: 6,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'group_4',
    name: 'Investment Club',
    avatar: 'https://ui-avatars.com/api/?name=Invest&background=0ea5e9&color=fff',
    description: 'Stock market discussions',
    createdBy: 'user_4',
    memberCount: 12,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// Helper function to get group by ID
const getGroupById = (id: string): Group | undefined => {
  return mockGroups.find((g) => g._id === id)
}

// Mock Chat Members for groups
export const mockChatMembers: Record<string, ChatMember[]> = {
  group_1: [
    {
      _id: 'user_1',
      name: 'Alice Johnson',
      avatar: mockUsers[0]?.avatar ?? '',
      status: 'online',
      role: 'admin',
      joinedAt: new Date().toISOString(),
    },
    {
      _id: 'user_2',
      name: 'Bob Smith',
      avatar: mockUsers[1]?.avatar ?? '',
      status: 'online',
      role: 'member',
      joinedAt: new Date().toISOString(),
    },
    {
      _id: 'user_3',
      name: 'Carol White',
      avatar: mockUsers[2]?.avatar ?? '',
      status: 'away',
      role: 'member',
      joinedAt: new Date().toISOString(),
    },
    {
      _id: 'user_current',
      name: 'John Doe',
      avatar: currentUser.avatar,
      status: 'online',
      role: 'member',
      joinedAt: new Date().toISOString(),
    },
  ],
  group_2: [
    {
      _id: 'user_2',
      name: 'Bob Smith',
      avatar: mockUsers[1]?.avatar ?? '',
      status: 'online',
      role: 'admin',
      joinedAt: new Date().toISOString(),
    },
    {
      _id: 'user_4',
      name: 'David Brown',
      avatar: mockUsers[3]?.avatar ?? '',
      status: 'offline',
      role: 'member',
      joinedAt: new Date().toISOString(),
    },
    {
      _id: 'user_5',
      name: 'Emma Davis',
      avatar: mockUsers[4]?.avatar ?? '',
      status: 'online',
      role: 'member',
      joinedAt: new Date().toISOString(),
    },
    {
      _id: 'user_current',
      name: 'John Doe',
      avatar: currentUser.avatar,
      status: 'online',
      role: 'member',
      joinedAt: new Date().toISOString(),
    },
  ],
}

// Helper function to format time
function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

// Helper function to format date
function formatDate(date: Date): string {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (date.toDateString() === today.toDateString()) {
    return formatTime(date)
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday'
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }
}

// Mock Messages (matching GroupChat model)
const generateMessages = (groupId: string): Message[] => {
  const messages: Message[] = [
    {
      id: 1,
      content: 'Hey everyone! How are you all doing today?',
      senderId: 'user_1',
      groupId: groupId,
      isRead: true,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      status: 'read',
    },
    {
      id: 2,
      content: "I'm doing great! Just finished the project deadline.",
      senderId: 'user_2',
      groupId: groupId,
      isRead: true,
      createdAt: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
      status: 'read',
    },
    {
      id: 3,
      content: "That's awesome! We should celebrate 🎉",
      senderId: 'user_3',
      groupId: groupId,
      isRead: true,
      createdAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
      status: 'read',
    },
    {
      id: 4,
      content: 'Count me in! What about this weekend?',
      senderId: 'user_current',
      groupId: groupId,
      isRead: true,
      createdAt: new Date(Date.now() - 21 * 60 * 60 * 1000).toISOString(),
      status: 'read',
      isOwnMessage: true,
    },
    {
      id: 5,
      content: "Perfect! I'll share the details soon.",
      senderId: 'user_1',
      groupId: groupId,
      isRead: false,
      createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
      status: 'delivered',
    },
    {
      id: 6,
      content: 'Great, looking forward to it!',
      senderId: 'user_5',
      groupId: groupId,
      isRead: false,
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      status: 'sent',
    },
    {
      id: 7,
      content: 'Has anyone seen the latest updates?',
      senderId: 'user_4',
      groupId: groupId,
      isRead: false,
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      status: 'sent',
    },
    {
      id: 8,
      content: 'Yes! The new features look amazing. Love the UI changes!',
      senderId: 'user_2',
      groupId: groupId,
      isRead: false,
      createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      status: 'sent',
    },
    {
      id: 9,
      content: 'Absolutely! Great work team 💪',
      senderId: 'user_1',
      groupId: groupId,
      isRead: false,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: 'sent',
    },
    {
      id: 10,
      content: 'Thanks everyone for your hard work!',
      senderId: 'user_current',
      groupId: groupId,
      isRead: false,
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      status: 'delivered',
      isOwnMessage: true,
    },
  ]
  return messages
}

// Mock Chats (derived from groups and direct chats)
export const mockChats: UIChat[] = [
  {
    _id: 'chat_1',
    groupId: mockGroups[0]!,
    name: mockGroups[0]!.name,
    avatar: mockGroups[0]!.avatar || '',
    type: 'group',
    members: mockChatMembers['group_1'],
    lastMessage: generateMessages('group_1')[9]!,
    lastMessageContent: 'Thanks everyone for your hard work!',
    lastMessageTime: formatDate(new Date(Date.now() - 30 * 60 * 1000)),
    unreadCount: 3,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'chat_2',
    groupId: mockGroups[1]!,
    name: mockGroups[1]!.name,
    avatar: mockGroups[1]!.avatar || '',
    type: 'group',
    members: mockChatMembers['group_2'],
    lastMessage: {
      id: 1,
      content: "Project update: We've hit our sprint goals!",
      senderId: 'user_2',
      groupId: 'group_2',
      isRead: false,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      status: 'sent',
    },
    lastMessageContent: "Project update: We've hit our sprint goals!",
    lastMessageTime: formatDate(new Date(Date.now() - 4 * 60 * 60 * 1000)),
    unreadCount: 5,
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'chat_3',
    groupId: mockGroups[2]!,
    name: mockGroups[2]!.name,
    avatar: mockGroups[2]!.avatar || '',
    type: 'group',
    members: mockChatMembers['group_1'],
    lastMessage: {
      id: 1,
      content: "Who's up for hiking this Saturday?",
      senderId: 'user_3',
      groupId: 'group_3',
      isRead: true,
      createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      status: 'read',
    },
    lastMessageContent: "Who's up for hiking this Saturday?",
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'chat_4',
    groupId: mockGroups[3]!,
    name: mockGroups[3]!.name,
    avatar: mockGroups[3]!.avatar || '',
    type: 'group',
    members: mockChatMembers['group_1'],
    lastMessage: {
      id: 1,
      content: 'Check out this new stock tip I found 📈',
      senderId: 'user_4',
      groupId: 'group_4',
      isRead: true,
      createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
      status: 'read',
    },
    lastMessageContent: 'Check out this new stock tip I found 📈',
    lastMessageTime: 'Sunday',
    unreadCount: 0,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// Get messages for a specific group
export const getMessagesByGroupId = (groupId: string): Message[] => {
  return generateMessages(groupId)
}

// Get a single chat by ID
export const getChatById = (chatId: string): Chat | undefined => {
  return mockChats.find((chat) => chat._id === chatId)
}

// Get messages with sender details populated
export const getMessagesWithSenderDetails = (groupId: string): Message[] => {
  const messages = generateMessages(groupId)
  return messages.map((msg) => {
    const senderId = typeof msg.senderId === 'string' ? msg.senderId : msg.senderId._id
    const sender = getUserById(senderId)
    return {
      ...msg,
      senderDetails: sender,
      isOwnMessage: senderId === currentUser._id,
    } as Message
  })
}

// Simulated API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Mock API functions
export const mockAPI = {
  async getChats(): Promise<Chat[]> {
    await delay(300)
    return mockChats
  },

  async getMessages(groupId: string): Promise<Message[]> {
    await delay(200)
    return getMessagesWithSenderDetails(groupId)
  },

  async sendMessage(content: string, groupId: string): Promise<Message> {
    await delay(100)
    const sender = getUserById(currentUser._id)
    const newMessage: Message = {
      id: Date.now(),
      content,
      senderId: currentUser._id,
      groupId,
      isRead: false,
      createdAt: new Date().toISOString(),
      status: 'sent',
      isOwnMessage: true,
      senderDetails: sender,
    }
    return newMessage
  },

  async searchChats(query: string): Promise<Chat[]> {
    await delay(200)
    const lowerQuery = query.toLowerCase()
    return mockChats.filter(
      (chat) =>
        chat.name.toLowerCase().includes(lowerQuery) ||
        chat.lastMessageContent?.toLowerCase().includes(lowerQuery),
    )
  },
}

// ============================================
// Meeting Mock Data (from backend GroupMeeting model)
// ============================================

import type { GroupMeeting, MeetingWithDetails, CreateMeetingRequest } from './typings/index.typings'

// Helper function to format date
function formatMeetingDate(date: Date): string {
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.toDateString() === today.toDateString()) {
    return 'Today'
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow'
  } else {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }
}

// Helper function to format time
function formatMeetingTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

// Helper function to get relative time
function getRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMs < 0) {
    if (diffMins >= -60) return `${Math.abs(diffMins)} min ago`
    if (diffHours >= -24) return `${Math.abs(diffHours)} hours ago`
    return `${Math.abs(diffDays)} days ago`
  } else {
    if (diffMins < 60) return `in ${diffMins} min`
    if (diffHours < 24) return `in ${diffHours} hours`
    return `in ${diffDays} days`
  }
}

// Mock Meetings (matching backend GroupMeeting model)
export const mockMeetings: GroupMeeting[] = [
  {
    _id: 'meeting_1',
    location: 'Community Center Hall A',
    created_by: mockUsers[0]!._id,
    invited: [
      { userId: mockUsers[0]!, status: 'accepted' },
      { userId: mockUsers[1]!, status: 'pending' },
      { userId: mockUsers[2]!, status: 'accepted' },
      { userId: mockUsers[3]!, status: 'declined' },
      { userId: mockUsers[4]!, status: 'pending' },
      { userId: currentUser, status: 'pending' },
    ],
    groupId: mockGroups[0]!,
    time: {
      from: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
      to: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
    },
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'meeting_2',
    location: 'TechHub Conference Room 3',
    created_by: mockUsers[1]!._id,
    invited: [
      { userId: mockUsers[1]!, status: 'accepted' },
      { userId: mockUsers[2]!, status: 'accepted' },
      { userId: mockUsers[4]!, status: 'accepted' },
      { userId: currentUser, status: 'accepted' },
    ],
    groupId: mockGroups[1]!,
    time: {
      from: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
      to: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
    },
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'meeting_3',
    location: 'Central Park Picnic Area',
    created_by: mockUsers[2]!._id,
    invited: [
      { userId: mockUsers[0]!, status: 'pending' },
      { userId: mockUsers[1]!, status: 'pending' },
      { userId: mockUsers[2]!, status: 'accepted' },
      { userId: mockUsers[3]!, status: 'pending' },
      { userId: currentUser, status: 'pending' },
    ],
    groupId: mockGroups[2]!,
    time: {
      from: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days
      to: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(),
    },
    createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'meeting_4',
    location: 'Investment Summit Hall',
    created_by: mockUsers[3]!._id,
    invited: [
      { userId: mockUsers[0]!, status: 'accepted' },
      { userId: mockUsers[3]!, status: 'accepted' },
      { userId: mockUsers[4]!, status: 'accepted' },
      { userId: currentUser, status: 'declined' },
    ],
    groupId: mockGroups[3]!,
    time: {
      from: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
      to: new Date(Date.now() - 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString(),
    },
    createdAt: new Date(Date.now() - 96 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'meeting_5',
    location: 'Zoom Online Meeting',
    created_by: currentUser._id,
    invited: [
      { userId: mockUsers[0]!, status: 'pending' },
      { userId: mockUsers[1]!, status: 'pending' },
      { userId: mockUsers[2]!, status: 'accepted' },
      { userId: currentUser, status: 'accepted' },
    ],
    groupId: mockGroups[0]!,
    time: {
      from: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days
      to: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000).toISOString(),
    },
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'meeting_6',
    location: 'Downtown Coffee Shop',
    created_by: mockUsers[4]!._id,
    invited: [
      { userId: mockUsers[0]!, status: 'accepted' },
      { userId: mockUsers[1]!, status: 'declined' },
      { userId: mockUsers[2]!, status: 'pending' },
      { userId: mockUsers[4]!, status: 'accepted' },
      { userId: currentUser, status: 'pending' },
    ],
    groupId: mockGroups[1]!,
    time: {
      from: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
      to: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString(),
    },
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// Helper function to get meeting by ID
const getMeetingById = (id: string): GroupMeeting | undefined => {
  return mockMeetings.find((m) => m._id === id)
}

// Helper function to transform meeting with details
const transformMeeting = (meeting: GroupMeeting): MeetingWithDetails => {
  const timeFrom = new Date(meeting.time.from)
  const timeTo = new Date(meeting.time.to)
  const isCreator = meeting.created_by === currentUser._id
  const userInvite = meeting.invited.find((inv) => (inv.userId as any)?._id === currentUser._id || inv.userId === currentUser._id)

  const responseCounts = {
    accepted: meeting.invited.filter((inv) => inv.status === 'accepted').length,
    declined: meeting.invited.filter((inv) => inv.status === 'declined').length,
    pending: meeting.invited.filter((inv) => inv.status === 'pending').length,
  }

  return {
    ...meeting,
    groupDetails: meeting.groupId as any,
    creatorDetails: meeting.created_by as any,
    invitedUsers: meeting.invited.map((inv) => ({
      userId: inv.userId as any,
      status: inv.status,
    })),
    isCreator,
    userResponse: userInvite?.status as 'pending' | 'accepted' | 'declined',
    responseCounts,
  }
}

// Get meetings with full details
export const getMeetingsWithDetails = (): MeetingWithDetails[] => {
  return mockMeetings.map(transformMeeting)
}

// Get meeting by ID with details
export const getMeetingByIdWithDetails = (id: string): MeetingWithDetails | undefined => {
  const meeting = getMeetingById(id)
  return meeting ? transformMeeting(meeting) : undefined
}

// Get user's meetings (where user is invited or creator)
export const getUserMeetings = (): MeetingWithDetails[] => {
  return mockMeetings
    .filter(
      (m) =>
        m.created_by === currentUser._id ||
        m.invited.some((inv) => (inv.userId as any)?._id === currentUser._id || inv.userId === currentUser._id),
    )
    .map(transformMeeting)
}

// Get upcoming meetings
export const getUpcomingMeetings = (): MeetingWithDetails[] => {
  const now = new Date()
  return mockMeetings
    .filter((m) => new Date(m.time.from) > now)
    .map(transformMeeting)
}

// Get past meetings
export const getPastMeetings = (): MeetingWithDetails[] => {
  const now = new Date()
  return mockMeetings
    .filter((m) => new Date(m.time.to) < now)
    .map(transformMeeting)
}

// Get meetings by group ID
export const getMeetingsByGroupId = (groupId: string): MeetingWithDetails[] => {
  return mockMeetings
    .filter((m) => (m.groupId as any)?._id === groupId || m.groupId === groupId)
    .map(transformMeeting)
}

// Get meetings created by user
export const getMeetingsByCreator = (userId: string): MeetingWithDetails[] => {
  return mockMeetings
    .filter((m) => m.created_by === userId)
    .map(transformMeeting)
}

// Search meetings
export const searchMeetings = (query: string): MeetingWithDetails[] => {
  const lowerQuery = query.toLowerCase()
  return mockMeetings
    .filter(
      (m) =>
        m.location.toLowerCase().includes(lowerQuery) ||
        (m.groupId as any)?.name?.toLowerCase().includes(lowerQuery),
    )
    .map(transformMeeting)
}

// Meeting Mock API functions
export const meetingMockAPI = {
  async getMeetings(): Promise<MeetingWithDetails[]> {
    await delay(300)
    return getMeetingsWithDetails()
  },

  async getMeetingById(meetingId: string): Promise<MeetingWithDetails | null> {
    await delay(200)
    return getMeetingByIdWithDetails(meetingId) || null
  },

  async getUpcomingMeetings(): Promise<MeetingWithDetails[]> {
    await delay(200)
    return getUpcomingMeetings()
  },

  async getPastMeetings(): Promise<MeetingWithDetails[]> {
    await delay(200)
    return getPastMeetings()
  },

  async getUserMeetings(): Promise<MeetingWithDetails[]> {
    await delay(200)
    return getUserMeetings()
  },

  async getMeetingsByGroup(groupId: string): Promise<MeetingWithDetails[]> {
    await delay(200)
    return getMeetingsByGroupId(groupId)
  },

  async createMeeting(data: CreateMeetingRequest): Promise<MeetingWithDetails> {
    await delay(300)
    const newMeeting: GroupMeeting = {
      _id: `meeting_${Date.now()}`,
      location: data.location,
      created_by: currentUser._id,
      invited: data.invited?.length
        ? data.invited.map((userId) => ({ userId: { _id: userId }, status: 'pending' as const }))
        : [{ userId: currentUser._id, status: 'accepted' as const }],
      groupId: data.groupId,
      time: data.time,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockMeetings.unshift(newMeeting)
    return transformMeeting(newMeeting)
  },

  async respondToMeeting(meetingId: string, status: 'accepted' | 'declined'): Promise<MeetingWithDetails | null> {
    await delay(200)
    const meeting = mockMeetings.find((m) => m._id === meetingId)
    if (!meeting) return null

    const inviteIndex = meeting.invited.findIndex(
      (inv) => (inv.userId as any)?._id === currentUser._id || inv.userId === currentUser._id,
    )
    if (inviteIndex !== -1) {
      meeting.invited[inviteIndex].status = status
    }
    return transformMeeting(meeting)
  },

  async deleteMeeting(meetingId: string): Promise<boolean> {
    await delay(200)
    const index = mockMeetings.findIndex((m) => m._id === meetingId)
    if (index !== -1) {
      mockMeetings.splice(index, 1)
      return true
    }
    return false
  },

  async searchMeetings(query: string): Promise<MeetingWithDetails[]> {
    await delay(200)
    return searchMeetings(query)
  },
}

// ============================================
// Group Invite Mock Data (from backend GroupInvite model)
// ============================================

import type { GroupInvite, InviteWithDetails, CreateInviteRequest } from './typings/index.typings'

// Helper function to format invite date
function formatInviteDate(date: Date): string {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (date.toDateString() === today.toDateString()) {
    return 'Today'
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday'
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }
}

// Helper function to get relative time for invites
function getInviteRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins > -60) return `${Math.abs(diffMins)} min ago`
  if (diffHours > -24) return `${Math.abs(diffHours)} hours ago`
  return `${Math.abs(diffDays)} days ago`
}

// Mock Invites (matching backend GroupInvite model)
export const mockInvites: GroupInvite[] = [
  {
    _id: 'invite_1',
    senderId: mockUsers[0]!._id, // Alice
    receiverId: currentUser._id, // Current user
    groupId: mockGroups[0]!, // Family Group
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'invite_2',
    senderId: mockUsers[1]!._id, // Bob
    receiverId: currentUser._id, // Current user
    groupId: mockGroups[1]!, // Project Team Alpha
    status: 'pending',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'invite_3',
    senderId: mockUsers[2]!._id, // Carol
    receiverId: currentUser._id, // Current user
    groupId: mockGroups[3]!, // Investment Club
    status: 'accepted',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'invite_4',
    senderId: currentUser._id, // Current user sent
    receiverId: mockUsers[3]!._id, // David
    groupId: mockGroups[0]!, // Family Group
    status: 'pending',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'invite_5',
    senderId: currentUser._id, // Current user sent
    receiverId: mockUsers[4]!._id, // Emma
    groupId: mockGroups[2]!, // Weekend Hangout
    status: 'declined',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'invite_6',
    senderId: mockUsers[0]!._id, // Alice
    receiverId: currentUser._id, // Current user
    groupId: mockGroups[2]!, // Weekend Hangout
    status: 'pending',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'invite_7',
    senderId: mockUsers[3]!._id, // David
    receiverId: currentUser._id, // Current user
    groupId: mockGroups[1]!, // Project Team Alpha
    status: 'accepted',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'invite_8',
    senderId: currentUser._id, // Current user sent
    receiverId: mockUsers[1]!._id, // Bob
    groupId: mockGroups[3]!, // Investment Club
    status: 'pending',
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(), // 2 days ago
    updatedAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
  },
]

// Helper function to get invite by ID
const getInviteById = (id: string): GroupInvite | undefined => {
  return mockInvites.find((inv) => inv._id === id)
}

// Helper function to transform invite with details
const transformInvite = (invite: GroupInvite): InviteWithDetails => {
  const senderId = typeof invite.senderId === 'string' ? invite.senderId : invite.senderId._id
  const receiverId = typeof invite.receiverId === 'string' ? invite.receiverId : invite.receiverId._id

  return {
    ...invite,
    senderDetails: invite.senderId as any,
    receiverDetails: invite.receiverId as any,
    groupDetails: invite.groupId as any,
    isIncoming: receiverId === currentUser._id,
    isOutgoing: senderId === currentUser._id,
  }
}

// Get invites with full details
export const getInvitesWithDetails = (): InviteWithDetails[] => {
  return mockInvites.map(transformInvite)
}

// Get invite by ID with details
export const getInviteByIdWithDetails = (id: string): InviteWithDetails | undefined => {
  const invite = getInviteById(id)
  return invite ? transformInvite(invite) : undefined
}

// Get incoming invites (received by current user)
export const getIncomingInvites = (): InviteWithDetails[] => {
  return mockInvites
    .filter((inv) => {
      const receiverId = typeof inv.receiverId === 'string' ? inv.receiverId : inv.receiverId._id
      return receiverId === currentUser._id
    })
    .map(transformInvite)
}

// Get outgoing invites (sent by current user)
export const getOutgoingInvites = (): InviteWithDetails[] => {
  return mockInvites
    .filter((inv) => {
      const senderId = typeof inv.senderId === 'string' ? inv.senderId : inv.senderId._id
      return senderId === currentUser._id
    })
    .map(transformInvite)
}

// Get pending invites
export const getPendingInvites = (): InviteWithDetails[] => {
  return mockInvites
    .filter((inv) => inv.status === 'pending')
    .map(transformInvite)
}

// Get invites by group ID
export const getInvitesByGroupId = (groupId: string): InviteWithDetails[] => {
  return mockInvites
    .filter((inv) => {
      const inviteGroupId = (inv.groupId as any)?._id || inv.groupId
      return inviteGroupId === groupId
    })
    .map(transformInvite)
}

// Search invites
export const searchInvites = (query: string): InviteWithDetails[] => {
  const lowerQuery = query.toLowerCase()
  return mockInvites
    .filter((inv) => {
      const group = inv.groupId as any
      const sender = inv.senderId as any
      const receiver = inv.receiverId as any

      return (
        group?.name?.toLowerCase().includes(lowerQuery) ||
        group?.description?.toLowerCase().includes(lowerQuery) ||
        sender?.name?.toLowerCase().includes(lowerQuery) ||
        receiver?.name?.toLowerCase().includes(lowerQuery) ||
        inv.status?.toLowerCase().includes(lowerQuery)
      )
    })
    .map(transformInvite)
}

// Invite Mock API functions
export const inviteMockAPI = {
  async getInvites(): Promise<InviteWithDetails[]> {
    await delay(300)
    return getInvitesWithDetails()
  },

  async getIncomingInvites(): Promise<InviteWithDetails[]> {
    await delay(300)
    return getIncomingInvites()
  },

  async getOutgoingInvites(): Promise<InviteWithDetails[]> {
    await delay(300)
    return getOutgoingInvites()
  },

  async getPendingInvites(): Promise<InviteWithDetails[]> {
    await delay(200)
    return getPendingInvites()
  },

  async getInviteById(inviteId: string): Promise<InviteWithDetails | null> {
    await delay(200)
    return getInviteByIdWithDetails(inviteId) || null
  },

  async createInvite(data: CreateInviteRequest): Promise<InviteWithDetails> {
    await delay(300)
    const newInvite: GroupInvite = {
      _id: `invite_${Date.now()}`,
      senderId: currentUser._id,
      receiverId: data.receiverId,
      groupId: data.groupId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockInvites.unshift(newInvite)
    return transformInvite(newInvite)
  },

  async respondToInvite(inviteId: string, status: 'accepted' | 'declined'): Promise<InviteWithDetails | null> {
    await delay(300)
    const invite = mockInvites.find((inv) => inv._id === inviteId)
    if (!invite) return null

    invite.status = status
    invite.updatedAt = new Date().toISOString()
    return transformInvite(invite)
  },

  async cancelInvite(inviteId: string): Promise<boolean> {
    await delay(200)
    const index = mockInvites.findIndex((inv) => inv._id === inviteId)
    if (index !== -1) {
      mockInvites.splice(index, 1)
      return true
    }
    return false
  },

  async searchInvites(query: string): Promise<InviteWithDetails[]> {
    await delay(200)
    return searchInvites(query)
  },

  async getInviteStats(): Promise<{
    total: number
    pending: number
    accepted: number
    declined: number
    incoming: number
    outgoing: number
  }> {
    await delay(100)
    const invites = getInvitesWithDetails()
    return {
      total: invites.length,
      pending: invites.filter((inv) => inv.status === 'pending').length,
      accepted: invites.filter((inv) => inv.status === 'accepted').length,
      declined: invites.filter((inv) => inv.status === 'declined').length,
      incoming: invites.filter((inv) => inv.isIncoming).length,
      outgoing: invites.filter((inv) => inv.isOutgoing).length,
    }
  },
}

// ============================================
// Election Mock Data (from backend Election model)
// ============================================

import type { 
  Election, 
  ElectionWithDetails, 
  Position, 
  PositionWithDetails, 
  Candidate, 
  CandidateWithDetails,
  Vote,
  CreateElectionRequest,
  CreatePositionRequest,
  NominateCandidateRequest,
  VoteRequest
} from './typings/index.typings'

// Helper function to format election date
function formatElectionDate(date: Date): string {
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
}

// Helper function to format election time
function formatElectionTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

// Helper function to check election status
function getElectionStatus(dateFrom: Date, dateTo: Date): 'active' | 'upcoming' | 'ended' {
  const now = new Date()
  if (now < dateFrom) return 'upcoming'
  if (now > dateTo) return 'ended'
  return 'active'
}

// Mock Elections (matching backend Election model)
export const mockElections: Election[] = [
  {
    _id: 'election_1',
    date_from: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    date_to: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
    groupId: mockGroups[0]!,
    created_by: mockUsers[0]!._id,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'election_2',
    date_from: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
    date_to: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days from now
    groupId: mockGroups[1]!,
    created_by: mockUsers[1]!._id,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'election_3',
    date_from: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
    date_to: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    groupId: mockGroups[2]!,
    created_by: mockUsers[2]!._id,
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'election_4',
    date_from: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    date_to: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
    groupId: mockGroups[3]!,
    created_by: currentUser._id,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'election_5',
    date_from: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days from now
    date_to: new Date(Date.now() + 22 * 24 * 60 * 60 * 1000).toISOString(), // 22 days from now
    groupId: mockGroups[0]!,
    created_by: mockUsers[3]!._id,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// Mock Positions (matching backend Position model)
export const mockPositions: Position[] = [
  {
    _id: 'position_1',
    position: 'President',
    electionId: 'election_1',
    created_by: mockUsers[0]!._id,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'position_2',
    position: 'Vice President',
    electionId: 'election_1',
    created_by: mockUsers[0]!._id,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'position_3',
    position: 'Secretary',
    electionId: 'election_1',
    created_by: mockUsers[0]!._id,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'position_4',
    position: 'Treasurer',
    electionId: 'election_2',
    created_by: mockUsers[1]!._id,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'position_5',
    position: 'Committee Member',
    electionId: 'election_2',
    created_by: mockUsers[1]!._id,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'position_6',
    position: 'President',
    electionId: 'election_3',
    created_by: mockUsers[2]!._id,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'position_7',
    position: 'Vice President',
    electionId: 'election_4',
    created_by: currentUser._id,
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'position_8',
    position: 'Secretary',
    electionId: 'election_4',
    created_by: currentUser._id,
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'position_9',
    position: 'President',
    electionId: 'election_5',
    created_by: mockUsers[3]!._id,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// Mock Candidates (matching backend Candidate model)
export const mockCandidates: Candidate[] = [
  {
    _id: 'candidate_1',
    userId: mockUsers[1]!._id,
    positionId: 'position_1',
    electionId: 'election_1',
    nominated_by: mockUsers[0]!._id,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_2',
    userId: mockUsers[2]!._id,
    positionId: 'position_1',
    electionId: 'election_1',
    nominated_by: mockUsers[0]!._id,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_3',
    userId: mockUsers[3]!._id,
    positionId: 'position_2',
    electionId: 'election_1',
    nominated_by: mockUsers[0]!._id,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_4',
    userId: mockUsers[4]!._id,
    positionId: 'position_3',
    electionId: 'election_1',
    nominated_by: mockUsers[0]!._id,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_5',
    userId: mockUsers[0]!._id,
    positionId: 'position_4',
    electionId: 'election_2',
    nominated_by: mockUsers[1]!._id,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_6',
    userId: mockUsers[2]!._id,
    positionId: 'position_5',
    electionId: 'election_2',
    nominated_by: mockUsers[1]!._id,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_7',
    userId: mockUsers[1]!._id,
    positionId: 'position_6',
    electionId: 'election_3',
    nominated_by: mockUsers[2]!._id,
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_8',
    userId: mockUsers[3]!._id,
    positionId: 'position_7',
    electionId: 'election_4',
    nominated_by: currentUser._id,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_9',
    userId: mockUsers[4]!._id,
    positionId: 'position_8',
    electionId: 'election_4',
    nominated_by: currentUser._id,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'candidate_10',
    userId: mockUsers[0]!._id,
    positionId: 'position_9',
    electionId: 'election_5',
    nominated_by: mockUsers[3]!._id,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// Mock Votes (matching backend Vote model)
export const mockVotes: Vote[] = [
  { _id: 'vote_1', electionId: 'election_1', candidateId: 'candidate_1', positionId: 'position_1', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_2', electionId: 'election_1', candidateId: 'candidate_1', positionId: 'position_1', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_3', electionId: 'election_1', candidateId: 'candidate_2', positionId: 'position_1', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_4', electionId: 'election_1', candidateId: 'candidate_3', positionId: 'position_2', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_5', electionId: 'election_1', candidateId: 'candidate_4', positionId: 'position_3', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_6', electionId: 'election_1', candidateId: 'candidate_4', positionId: 'position_3', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_7', electionId: 'election_1', candidateId: 'candidate_4', positionId: 'position_3', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_8', electionId: 'election_3', candidateId: 'candidate_7', positionId: 'position_6', createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_9', electionId: 'election_3', candidateId: 'candidate_7', positionId: 'position_6', createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
  { _id: 'vote_10', electionId: 'election_3', candidateId: 'candidate_7', positionId: 'position_6', createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
]

// Helper function to get election by ID
const getElectionById = (id: string): Election | undefined => {
  return mockElections.find((e) => e._id === id)
}

// Helper function to get position by ID
const getPositionById = (id: string): Position | undefined => {
  return mockPositions.find((p) => p._id === id)
}

// Helper function to get candidate by ID
const getCandidateById = (id: string): Candidate | undefined => {
  return mockCandidates.find((c) => c._id === id)
}

// Helper function to get vote count for a candidate
const getVoteCount = (candidateId: string): number => {
  return mockVotes.filter((v) => v.candidateId === candidateId).length
}

// Helper function to transform election with details
const transformElection = (election: Election): ElectionWithDetails => {
  const dateFrom = new Date(election.date_from)
  const dateTo = new Date(election.date_to)
  const status = getElectionStatus(dateFrom, dateTo)
  const isCreator = election.created_by === currentUser._id

  const electionPositions = mockPositions
    .filter((p) => (p.electionId as any)?._id === election._id || p.electionId === election._id)
    .map((p) => transformPositionWithCandidates(p))

  const allCandidates = mockCandidates.filter(
    (c) => (c.electionId as any)?._id === election._id || c.electionId === election._id
  )

  return {
    ...election,
    groupDetails: election.groupId as any,
    creatorDetails: election.created_by as any,
    isCreator,
    isActive: status === 'active',
    isUpcoming: status === 'upcoming',
    isEnded: status === 'ended',
    positions: electionPositions,
    totalCandidates: allCandidates.length,
    totalVotes: mockVotes.filter((v) => (v.electionId as any)?._id === election._id || v.electionId === election._id).length,
  }
}

// Helper function to transform position with candidates
const transformPositionWithCandidates = (position: Position): PositionWithDetails => {
  const positionCandidates = mockCandidates
    .filter((c) => (c.positionId as any)?._id === position._id || c.positionId === position._id)
    .map(transformCandidate)

  return {
    ...position,
    electionDetails: position.electionId as any,
    creatorDetails: position.created_by as any,
    candidates: positionCandidates,
    totalCandidates: positionCandidates.length,
  }
}

// Helper function to transform candidate with details
const transformCandidate = (candidate: Candidate): CandidateWithDetails => {
  return {
    ...candidate,
    userDetails: candidate.userId as any,
    positionDetails: candidate.positionId as any,
    electionDetails: candidate.electionId as any,
    nominatedByDetails: candidate.nominated_by as any,
    totalVotes: getVoteCount(candidate._id),
  }
}

// Get elections with full details
export const getElectionsWithDetails = (): ElectionWithDetails[] => {
  return mockElections.map(transformElection)
}

// Get election by ID with details
export const getElectionByIdWithDetails = (id: string): ElectionWithDetails | undefined => {
  const election = getElectionById(id)
  return election ? transformElection(election) : undefined
}

// Get positions for an election with candidates
export const getPositionsWithCandidates = (electionId: string): PositionWithDetails[] => {
  return mockPositions
    .filter((p) => (p.electionId as any)?._id === electionId || p.electionId === electionId)
    .map(transformPositionWithCandidates)
}

// Get candidates for a position
export const getCandidatesForPosition = (positionId: string): CandidateWithDetails[] => {
  return mockCandidates
    .filter((c) => (c.positionId as any)?._id === positionId || c.positionId === positionId)
    .map(transformCandidate)
}

// Get all candidates for an election
export const getCandidatesForElection = (electionId: string): CandidateWithDetails[] => {
  return mockCandidates
    .filter((c) => (c.electionId as any)?._id === electionId || c.electionId === electionId)
    .map(transformCandidate)
}

// Get active elections
export const getActiveElections = (): ElectionWithDetails[] => {
  const now = new Date()
  return mockElections
    .filter((e) => {
      const dateFrom = new Date(e.date_from)
      const dateTo = new Date(e.date_to)
      return dateFrom <= now && dateTo >= now
    })
    .map(transformElection)
}

// Get upcoming elections
export const getUpcomingElections = (): ElectionWithDetails[] => {
  const now = new Date()
  return mockElections
    .filter((e) => new Date(e.date_from) > now)
    .map(transformElection)
}

// Get ended elections
export const getEndedElections = (): ElectionWithDetails[] => {
  const now = new Date()
  return mockElections
    .filter((e) => new Date(e.date_to) < now)
    .map(transformElection)
}

// Get elections by group ID
export const getElectionsByGroupId = (groupId: string): ElectionWithDetails[] => {
  return mockElections
    .filter((e) => (e.groupId as any)?._id === groupId || e.groupId === groupId)
    .map(transformElection)
}

// Get elections created by user
export const getElectionsByCreator = (userId: string): ElectionWithDetails[] => {
  return mockElections
    .filter((e) => e.created_by === userId)
    .map(transformElection)
}

// Search elections
export const searchElections = (query: string): ElectionWithDetails[] => {
  const lowerQuery = query.toLowerCase()
  return mockElections
    .filter((e) => {
      const group = e.groupId as any
      return group?.name?.toLowerCase().includes(lowerQuery)
    })
    .map(transformElection)
}

// Election Mock API functions
export const electionMockAPI = {
  async getElections(): Promise<ElectionWithDetails[]> {
    await delay(300)
    return getElectionsWithDetails()
  },

  async getElectionById(electionId: string): Promise<ElectionWithDetails | null> {
    await delay(200)
    return getElectionByIdWithDetails(electionId) || null
  },

  async getActiveElections(): Promise<ElectionWithDetails[]> {
    await delay(200)
    return getActiveElections()
  },

  async getUpcomingElections(): Promise<ElectionWithDetails[]> {
    await delay(200)
    return getUpcomingElections()
  },

  async getEndedElections(): Promise<ElectionWithDetails[]> {
    await delay(200)
    return getEndedElections()
  },

  async getElectionsByGroup(groupId: string): Promise<ElectionWithDetails[]> {
    await delay(200)
    return getElectionsByGroupId(groupId)
  },

  async createElection(data: CreateElectionRequest): Promise<ElectionWithDetails> {
    await delay(300)
    const newElection: Election = {
      _id: `election_${Date.now()}`,
      date_from: data.date_from,
      date_to: data.date_to,
      groupId: data.groupId,
      created_by: currentUser._id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockElections.unshift(newElection)
    return transformElection(newElection)
  },

  async deleteElection(electionId: string): Promise<boolean> {
    await delay(200)
    const index = mockElections.findIndex((e) => e._id === electionId)
    if (index !== -1) {
      mockElections.splice(index, 1)
      // Also remove related positions and candidates
      mockPositions.filter((p) => (p.electionId as any)?._id === electionId || p.electionId === electionId).forEach((p) => {
        const pIndex = mockPositions.findIndex((mp) => mp._id === p._id)
        if (pIndex !== -1) mockPositions.splice(pIndex, 1)
      })
      mockCandidates.filter((c) => (c.electionId as any)?._id === electionId || c.electionId === electionId).forEach((c) => {
        const cIndex = mockCandidates.findIndex((mc) => mc._id === c._id)
        if (cIndex !== -1) mockCandidates.splice(cIndex, 1)
      })
      return true
    }
    return false
  },

  async searchElections(query: string): Promise<ElectionWithDetails[]> {
    await delay(200)
    return searchElections(query)
  },

  // Position API
  async getPositions(electionId: string): Promise<PositionWithDetails[]> {
    await delay(200)
    return getPositionsWithCandidates(electionId)
  },

  async createPosition(data: CreatePositionRequest): Promise<PositionWithDetails> {
    await delay(300)
    const newPosition: Position = {
      _id: `position_${Date.now()}`,
      position: data.position,
      electionId: data.electionId,
      created_by: currentUser._id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockPositions.push(newPosition)
    return transformPositionWithCandidates(newPosition)
  },

  async deletePosition(positionId: string): Promise<boolean> {
    await delay(200)
    const index = mockPositions.findIndex((p) => p._id === positionId)
    if (index !== -1) {
      mockPositions.splice(index, 1)
      // Also remove related candidates
      mockCandidates.filter((c) => (c.positionId as any)?._id === positionId || c.positionId === positionId).forEach((c) => {
        const cIndex = mockCandidates.findIndex((mc) => mc._id === c._id)
        if (cIndex !== -1) mockCandidates.splice(cIndex, 1)
      })
      return true
    }
    return false
  },

  // Candidate API
  async getCandidates(electionId: string): Promise<CandidateWithDetails[]> {
    await delay(200)
    return getCandidatesForElection(electionId)
  },

  async getCandidatesForPosition(positionId: string): Promise<CandidateWithDetails[]> {
    await delay(200)
    return getCandidatesForPosition(positionId)
  },

  async nominateCandidate(data: NominateCandidateRequest): Promise<CandidateWithDetails> {
    await delay(300)
    const newCandidate: Candidate = {
      _id: `candidate_${Date.now()}`,
      userId: data.userId,
      positionId: data.positionId,
      electionId: data.electionId,
      nominated_by: currentUser._id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockCandidates.push(newCandidate)
    return transformCandidate(newCandidate)
  },

  async deleteCandidate(candidateId: string): Promise<boolean> {
    await delay(200)
    const index = mockCandidates.findIndex((c) => c._id === candidateId)
    if (index !== -1) {
      mockCandidates.splice(index, 1)
      return true
    }
    return false
  },

  // Vote API
  async castVote(data: VoteRequest): Promise<{ success: boolean; message: string }> {
    await delay(300)
    // Check if user already voted for this position in this election
    const hasVoted = mockVotes.some(
      (v) => 
        ((v.electionId as any)?._id === data.electionId || v.electionId === data.electionId) &&
        ((v.positionId as any)?._id === data.positionId || v.positionId === data.positionId)
    )
    
    if (hasVoted) {
      return { success: false, message: 'You have already voted for this position' }
    }

    const newVote: Vote = {
      _id: `vote_${Date.now()}`,
      electionId: data.electionId,
      candidateId: data.candidateId,
      positionId: data.positionId,
      createdAt: new Date().toISOString(),
    }
    mockVotes.push(newVote)
    return { success: true, message: 'Vote cast successfully' }
  },

  async getElectionResults(electionId: string): Promise<{
    votes_by_candidate: Array<{
      total_votes: number
      candidate: {
        _id: string
        name: string
        nominated_by: { _id: string; name: string }
      }
      position: { _id: string; position: string }
    }>
    votes_by_position: Array<{
      position: { _id: string; position: string }
      total_votes: number
    }>
  }> {
    await delay(300)
    
    const electionCandidates = mockCandidates.filter(
      (c) => (c.electionId as any)?._id === electionId || c.electionId === electionId
    )

    const votesByCandidate = electionCandidates.map((candidate) => {
      const user = candidate.userId as any
      const nominatedBy = candidate.nominated_by as any
      const position = candidate.positionId as any
      const voteCount = mockVotes.filter(
        (v) => (v.candidateId as any)?._id === candidate._id || v.candidateId === candidate._id
      ).length

      return {
        total_votes: voteCount,
        candidate: {
          _id: candidate._id,
          name: user?.name || 'Unknown',
          nominated_by: {
            _id: nominatedBy?._id || nominatedBy,
            name: nominatedBy?.name || 'Unknown',
          },
        },
        position: {
          _id: position?._id || position,
          position: position?.position || 'Unknown',
        },
      }
    })

    const electionPositions = mockPositions.filter(
      (p) => (p.electionId as any)?._id === electionId || p.electionId === electionId
    )

    const votesByPosition = electionPositions.map((position) => {
      const positionVoteCount = mockVotes.filter(
        (v) => (v.positionId as any)?._id === position._id || v.positionId === position._id
      ).length

      return {
        position: {
          _id: position._id,
          position: position.position,
        },
        total_votes: positionVoteCount,
      }
    })

    return {
      votes_by_candidate: votesByCandidate.sort((a, b) => b.total_votes - a.total_votes),
      votes_by_position: votesByPosition,
    }
  },

  async hasUserVoted(electionId: string, positionId: string): Promise<boolean> {
    await delay(100)
    return mockVotes.some(
      (v) => 
        ((v.electionId as any)?._id === electionId || v.electionId === electionId) &&
        ((v.positionId as any)?._id === positionId || v.positionId === positionId)
    )
  },

  async getElectionStats(): Promise<{
    total: number
    active: number
    upcoming: number
    ended: number
    totalVotes: number
  }> {
    await delay(100)
    const elections = getElectionsWithDetails()
    return {
      total: elections.length,
      active: elections.filter((e) => e.isActive).length,
      upcoming: elections.filter((e) => e.isUpcoming).length,
      ended: elections.filter((e) => e.isEnded).length,
      totalVotes: mockVotes.length,
    }
  },
}

// ============================================
// Group Mock Data (from backend Group model)
// ============================================

import type { GroupWithDetails, GroupMemberWithUser } from './typings/index.typings'

// Helper function to format group date
function formatGroupDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Mock Group Members data (combining users with group memberships)
const mockGroupMembersData: Array<{
  _id: string
  user: User
  role: 'admin' | 'member'
  joinedAt: string
}> = [
  {
    _id: 'gm_1',
    user: mockUsers[0]!,
    role: 'admin',
    joinedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'gm_2',
    user: mockUsers[1]!,
    role: 'member',
    joinedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'gm_3',
    user: mockUsers[2]!,
    role: 'member',
    joinedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'gm_4',
    user: mockUsers[3]!,
    role: 'member',
    joinedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'gm_5',
    user: mockUsers[4]!,
    role: 'member',
    joinedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: 'gm_6',
    user: currentUser,
    role: 'member',
    joinedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

// Helper function to get group details by ID
const getGroupDetailsById = (groupId: string): GroupWithDetails | undefined => {
  const group = getGroupById(groupId)
  if (!group) return undefined

  const createdByUser = getUserById(
    typeof group.createdBy === 'string' ? group.createdBy : group.createdBy._id
  )

  // Filter members for this group (for demo, we'll use mockGroupMembersData)
  // In real app, this would be filtered by groupId
  const members = mockGroupMembersData.map((gm) => ({
    _id: gm._id,
    user: gm.user,
    role: gm.role,
    joinedAt: gm.joinedAt,
  })) as GroupMemberWithUser[]

  const isCreator = createdByUser?._id === currentUser._id
  const isMember = members.some((m) => m.user._id === currentUser._id)

  return {
    _id: group._id,
    name: group.name,
    avatar: group.avatar,
    description: group.description,
    createdBy: createdByUser!,
    createdAt: group.createdAt!,
    updatedAt: group.updatedAt,
    memberCount: members.length,
    members,
    isCreator,
    isMember,
  }
}

// Get all groups with details
export const getGroupsWithDetails = (): GroupWithDetails[] => {
  return mockGroups
    .filter((g) => getGroupDetailsById(g._id))
    .map((g) => getGroupDetailsById(g._id)!)
}

// Get group details by ID
export const getGroupDetailsByIdFromMock = (groupId: string): GroupWithDetails | undefined => {
  return getGroupDetailsById(groupId)
}

// Get groups where user is a member
export const getUserGroupsWithDetails = (): GroupWithDetails[] => {
  return mockGroups
    .filter((g) => {
      const details = getGroupDetailsById(g._id)
      return details?.isMember
    })
    .map((g) => getGroupDetailsById(g._id)!)
}

// Group Mock API functions
export const groupMockAPI = {
  async getGroups(): Promise<GroupWithDetails[]> {
    await delay(300)
    return getGroupsWithDetails()
  },

  async getGroupById(groupId: string): Promise<GroupWithDetails | null> {
    await delay(200)
    return getGroupDetailsById(groupId) || null
  },

  async getUserGroups(): Promise<GroupWithDetails[]> {
    await delay(300)
    return getUserGroupsWithDetails()
  },

  async createGroup(data: { name: string; description: string }): Promise<GroupWithDetails> {
    await delay(300)
    const newGroup: Group = {
      _id: `group_${Date.now()}`,
      name: data.name,
      description: data.description,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=random`,
      createdBy: currentUser._id,
      memberCount: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockGroups.unshift(newGroup)

    const newMember: GroupMemberWithUser = {
      _id: `gm_${Date.now()}`,
      user: currentUser,
      role: 'admin',
      joinedAt: new Date().toISOString(),
    }

    return {
      _id: newGroup._id,
      name: newGroup.name,
      avatar: newGroup.avatar,
      description: newGroup.description,
      createdBy: currentUser,
      createdAt: newGroup.createdAt!,
      memberCount: 1,
      members: [newMember],
      isCreator: true,
      isMember: true,
    }
  },

  async deleteGroup(groupId: string): Promise<boolean> {
    await delay(200)
    const index = mockGroups.findIndex((g) => g._id === groupId)
    if (index !== -1) {
      mockGroups.splice(index, 1)
      return true
    }
    return false
  },

  async leaveGroup(groupId: string): Promise<boolean> {
    await delay(200)
    const group = getGroupDetailsById(groupId)
    if (group && !group.isCreator) {
      // In real app, this would remove the membership
      return true
    }
    return false
  },

  async addMembers(groupId: string, userIds: string[]): Promise<{ addedCount: number }> {
    await delay(300)
    // In real app, this would add members to the group
    return { addedCount: userIds.length }
  },

  async removeMember(groupId: string, userId: string): Promise<boolean> {
    await delay(200)
    // In real app, this would remove a member from the group
    return true
  },

  async searchGroups(query: string): Promise<GroupWithDetails[]> {
    await delay(200)
    const lowerQuery = query.toLowerCase()
    return getGroupsWithDetails().filter(
      (g) =>
        g.name.toLowerCase().includes(lowerQuery) ||
        g.description?.toLowerCase().includes(lowerQuery)
    )
  },

  async getGroupStats(): Promise<{
    total: number
    userGroups: number
  }> {
    await delay(100)
    const groups = getGroupsWithDetails()
    return {
      total: groups.length,
      userGroups: groups.filter((g) => g.isMember).length,
    }
  },
}
