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
