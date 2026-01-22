// Mock Data Service - simulating backend API responses
// Uses types from backend models via frontend typings

import type { User, Group, Chat, Message, ChatMember, CurrentUser } from './typings/index.typings'

// Mock Current User (matches CurrentUser interface)
export const currentUser: CurrentUser = {
  _id: 'user_current',
  name: 'John Doe',
  avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random',
  email: 'john@example.com',
  status: 'online',
  role: "member"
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

// Mock Chats (derived from groups)
export const mockChats: Chat[] = [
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
