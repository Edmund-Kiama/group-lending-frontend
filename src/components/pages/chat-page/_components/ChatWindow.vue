<template>
  <div class="flex flex-col h-full w-full bg-background">
    <!-- Delete Chat Modal -->
    <DeleteChatModal
      :is-open="isDeleteModalOpen"
      :chat-name="chat?.name"
      @close="isDeleteModalOpen = false"
      @confirm="confirmDeleteChat"
    />

    <!-- Leave Group Modal -->
    <LeaveGroupModal
      :is-open="isLeaveGroupModalOpen"
      :group-name="chat?.name"
      :is-loading="isLeavingGroup"
      @close="isLeaveGroupModalOpen = false"
      @confirm="confirmLeaveGroup"
    />

    <!-- Schedule Meeting Modal -->
    <ChatMeetingModal
      :is-open="isMeetingModalOpen"
      :group-id="chatGroupId"
      :group-name="chat?.name || ''"
      :group-avatar="chat?.avatar"
      :available-users="groupMembers"
      :loading="isCreatingMeeting"
      @close="isMeetingModalOpen = false"
      @submit="handleCreateMeeting"
    />

    <!-- Invite Members Modal -->
    <ChatInviteModal
      :is-open="isInviteModalOpen"
      :group-id="inviteGroupId"
      :group-name="chat?.name || ''"
      :group-avatar="chat?.avatar"
      :loading="isCreatingInvite"
      @close="isInviteModalOpen = false"
      @submit="handleCreateInvite"
    />

    <!-- Add Members Modal -->
    <AddMembersModal
      :is-open="isAddMembersModalOpen"
      :group-id="groupId"
      :group-name="chat?.name || ''"
      :group-avatar="chat?.avatar"
      :loading="isAddingMembers"
      @close="isAddMembersModalOpen = false"
      @submit="handleAddMembers"
    />

    <!-- Create Election Modal -->
    <ChatCreateElectionModal
      :is-open="isCreateElectionModalOpen"
      :group-id="chatGroupId"
      :group-name="chat?.name || ''"
      :group-avatar="chat?.avatar"
      :loading="false"
      @close="isCreateElectionModalOpen = false"
      @submit="handleCreateElection"
    />

    <!-- Toast Notification -->
    <Transition name="toast">
      <div
        v-if="toast.show"
        class="fixed bottom-6 right-6 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50"
        :class="toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
      >
        <i :class="toast.type === 'success' ? 'pi pi-check-circle' : 'pi pi-times-circle'" class="text-xl"></i>
        <span class="font-medium">{{ toast.message }}</span>
      </div>
    </Transition>

    <!-- No Chat Selected State -->
    <div
      v-if="!chat"
      class="flex-1 flex flex-col items-center justify-center bg-secondary-50"
    >
      <div class="text-center p-8">
      
        <i 
          class="pi pi-comments text-accent text-5xl" 
        ></i>
        <h2 class="text-2xl font-light text-secondary mb-2">Group Lending</h2>
        <p class="text-muted max-w-md">
          Select a conversation from the sidebar to start chatting with your groups.
        </p>
      </div>
    </div>

    <!-- Chat Content -->
    <template v-else>
      <!-- Header -->
      <div
        class="flex items-center justify-between px-4 py-3 bg-surface border-b border-muted"
      >
        <div class="flex items-center gap-3">
          <router-link
          v-if="chat?.type==='group'"
            :to="`/group/${chatGroupId}`"
            class="flex items-center gap-3 group"
          >
          <div class="w-14 h-14 rounded-full overflow-hidden">
            <Avatar 
            v-if="chat.avatar"
            :avatar="chat.avatar"
            :alt="'avatar'"
            :size="'lg'"
            ></Avatar>
            <img
            v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(chat.name)}&background=random`"
                :alt="chat.name"
                class="w-14 h-14 rounded-full"
              />
          </div>  
          <div>
              <h3 class="font-medium text-primary hover:text-accent/50  transition-colors duration-250  decoration-2">{{ chat.name }}</h3>
              <p v-if="chat.type === 'group'" class="text-xs text-secondary">
                {{ chat.members?.length || 0 }} members
              </p>
            </div>
          </router-link>
          <router-link
          v-else
            :to="`/user/${getOtherParticipantId}`"
            class="flex items-center gap-3 group"
          >
          <div class="w-14 h-14 rounded-full overflow-hidden">
            <Avatar 
            v-if="chat.avatar"
            :avatar="chat.avatar"
            :alt="'avatar'"
            :size="'lg'"
            ></Avatar>
            <img
            v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(chat.name)}&background=random`"
                :alt="chat.name"
                class="w-14 h-14 rounded-full"
              />
          </div>  
          <div>
              <h3 class="font-medium text-primary hover:text-accent/50  transition-colors duration-250  decoration-2">{{ chat.name }}</h3>
            </div>
          </router-link>
        </div>
        <div class="flex items-center gap-2">
          <button
            v-if="chat?.type === 'group' && currentUser?.role === 'admin'"
              @click="openAddMembersModal"
            class="p-2 rounded-full text-secondary hover:text-accent/50  transition-colors duration-250  "
            aria-label="Add user"
          >
            <i class="pi pi-user-plus text-xl"></i>
          </button>
          <div class="relative">
            <button
              @click="toggleOptionsMenu"
              class="p-2 rounded-full text-secondary hover:text-accent/50  transition-colors duration-250 "
              aria-label="More options"
            >
            <i class="pi pi-ellipsis-v text-lg"></i>
            </button>
            
            <!-- Options Dropdown Menu -->
            <transition
              enter-active-class="transition ease-out duration-100"
              enter-from-class="transform opacity-0 scale-95"
              enter-to-class="transform opacity-100 scale-100"
              leave-active-class="transition ease-in duration-75"
              leave-from-class="transform opacity-100 scale-100"
              leave-to-class="transform opacity-0 scale-95"
            >
              <div
                v-if="showOptionsMenu"
                class="absolute right-0 mt-2 w-56 bg-popover rounded-lg shadow-lg border border-muted py-1 z-50"
              >
                <!-- Direct Chat Menu Options -->
                <template v-if="isDirectChat">
                  <button
                    @click="viewMoreDetails"
                    class="flex items-center gap-3 w-full px-4 py-2 text-primary hover:bg-primary/10 cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-user text-secondary"></i>
                    <span>View More Details</span>
                  </button>
                  <div class="border-t border-muted my-1"></div>
                  <button
                    @click="isDeleteModalOpen = true"
                    class="flex items-center gap-3 w-full px-4 py-2 text-red-500 hover:bg-red-50 cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-trash"></i>
                    <span>Delete Chat</span>
                  </button>
                </template>

                <!-- Group Chat Menu Options -->
                <template v-else>
                  <router-link
                    :to="`/group/${chatGroupId}`"
                    class="flex items-center gap-3 px-4 py-2 text-primary hover:bg-primary/10 cursor-pointer transition-colors duration250"
                    @click="showOptionsMenu = false"
                  >
                    <i class="pi pi-info-circle text-secondary"></i>
                    <span>View Group Info</span>
                  </router-link>
                  <div class="border-t border-muted my-1"></div>
                  <button
                    v-if="currentUser?.role === 'admin'"
                    @click="openAddMembersModal"
                    class="flex items-center gap-3 w-full px-4 py-2 text-primary hover:bg-primary/10 cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-user-plus text-secondary"></i>
                    <span>Add Members</span>
                  </button>
                  <button
                    @click="openMeetingModal"
                    class="flex items-center gap-3 w-full px-4 py-2 text-primary hover:bg-primary/10 cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-calendar text-secondary"></i>
                    <span>Schedule Meeting</span>
                  </button>
                  <button
                    v-if="currentUser?.role === 'admin'"
                    @click="openInviteModal"
                    class="flex items-center gap-3 w-full px-4 py-2 text-primary hover:bg-primary/10 cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-envelope text-secondary"></i>
                    <span>Invite Members</span>
                  </button>
                  <button
                    v-if="currentUser?.role === 'admin'"
                    @click="openCreateElectionModal"
                    class="flex items-center gap-3 w-full px-4 py-2 text-primary hover:bg-primary/10 cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-check-square text-secondary"></i>
                    <span>Create Election</span>
                  </button>
                  <div class="border-t border-muted my-1"></div>
                  <button
                    @click="openLeaveGroupModal"
                    class="flex items-center gap-3 w-full px-4 py-2 text-orange-600 hover:bg-orange-50 cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-sign-out"></i>
                    <span>Leave Group</span>
                  </button>
                </template>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- Messages Area -->
      <div
  ref="messagesContainer"
  class="flex-1 overflow-y-auto p-4 space-y-2"
>
  <!-- Loading State -->
  <div v-if="isMessagesLoading" class="flex items-center justify-center py-8">
    <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
  </div>

  <!-- Empty State -->
  <div v-else-if="!apiMessages || apiMessages.length === 0" class="flex flex-col items-center justify-center py-12">
    <i class="pi pi-comment text-secondary text-3xl mb-3"></i>
    <p class="text-secondary text-center">No messages yet</p>
    <p class="text-muted text-xs text-center mt-1">Send a message to start the conversation</p>
  </div>

  <!-- Message Groups -->
  <template v-else>
    <!-- Date Separator -->
    <div v-for="(group, date) in groupedMessages" :key="date" class="space-y-2">
      <div class="flex justify-center mb-4">
        <span class="px-3 py-1 bg-muted text-secondary text-xs rounded-full">
          {{ date }}
        </span>
      </div>

      <!-- Message Bubbles -->
      <div class="flex flex-col gap-2">
        <template v-for="(message, index) in group" :key="(message as any)._id || index">
          <div
            :class="[
              'flex',
              (message as MessageWithDetails).isOwnMessage ? 'justify-end' : 'justify-start'
            ]"
          >
            <div
              :class="[
                'max-w-[65%] rounded-lg px-3 py-2 relative',
                (message as MessageWithDetails).isOwnMessage
                  ? 'bg-accent/40 text-primary'
                  : 'bg-muted/70 text-primary',
              ]"
            >
              <!-- Sender Name -->
              <p
                v-if="!(message as MessageWithDetails).isOwnMessage && (message as MessageWithDetails).senderDetails"
                class="text-xs font-bold text-accent/80 mb-1"
              >
                {{ ((message as MessageWithDetails).senderDetails as any).name }}
              </p>

              <!-- Message Content -->
              <p class="text-sm whitespace-pre-wrap text-primary/80 wrap-break-words">
                {{ getMessageContent(message as MessageWithDetails) }}
              </p>

              <!-- Time and Status -->
              <div
                :class="[
                  'flex items-center justify-end gap-1 mt-1 text-[10px] font-light',
                  (message as MessageWithDetails).isOwnMessage ? 'text-accent' : 'text-secondary'
                ]"
              >
                <span>
                  {{ getMessageTime(message as MessageWithDetails) }}
                </span>

                <svg
                  v-if="(message as MessageWithDetails).isOwnMessage && (message as any).status"
                  :class="[
                    'w-3 h-3',
                    (message as any).status === 'read' ? 'text-info-500' : ''
                  ]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    v-if="(message as any).status === 'sent'"
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                  <path
                    v-else-if="(message as any).status === 'delivered'"
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                  <path
                    v-else-if="(message as any).status === 'read'"
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </template>

  <!-- Typing Indicator -->
  <div v-if="isTyping" class="flex justify-start">
    <div class="bg-muted rounded-lg px-4 py-3">
      <div class="flex space-x-1">
        <div class="w-2 h-2 bg-muted-400 rounded-full animate-bounce"></div>
        <div class="w-2 h-2 bg-muted-400 rounded-full animate-bounce"></div>
        <div class="w-2 h-2 bg-muted-400 rounded-full animate-bounce"></div>
      </div>
    </div>
  </div>
</div>


      <!-- Message Input -->
    <div class="px-4">
      <div class="bg-muted border-t border-secondary px-3 py-2 mx-2 rounded-4xl">
        <div class="flex items-center gap-2">
          <button
            class="p-2 rounded-full hover:bg-secondary-100 transition-colors"
            aria-label="Attach file"
          >
          <i class="pi pi-link text-secondary "></i>
          </button>
          <button
            class="p-2 rounded-full hover:bg-secondary-100 transition-colors"
            aria-label="Emoji"
          >
          <i class="pi pi-face-smile text-secondary "></i>

          </button>
          <input
            v-model="messageInput"
            @keyup.enter="sendMessage"
            type="text"
            placeholder="Type a message..."
            class="flex-1 px-4 py-2 bg-secondary-50 rounded-full text-sm placeholder-muted text-primary focus:outline-none focus:ring-none "
          />
          <button
            @click="sendMessage"
            :disabled="!messageInput.trim()"
            class="flex justify-center items-center w-10 h-10 rounded-full bg-accent text-white hover:bg-accent-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Send message"
          >
          <i class="pi pi-send text-background"></i>

          </button>
        </div>
      </div>
    </div>
    </template>

    <!-- Click outside to close menu -->
    <div
      v-if="showOptionsMenu"
      @click="showOptionsMenu = false"
      class="fixed inset-0 z-40"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted, reactive } from 'vue'
import type { UIChat, MessageWithDetails, User, MeetingTime, ChatMember } from '../../../../lib/typings/index.typings'
import { useMessages } from '../../../../lib/apis/message/list-messages.api'
import { useSendMessage } from '../../../../lib/apis/message/send-message.api'
import { useDeleteChatMutation } from '../../../../lib/apis/chat/delete-chat.api'
import { useCreateMeetingMutation } from '../../../../lib/apis/meeting/create-meeting.api'
import { useCreateInviteMutation } from '../../../../lib/apis/group-invite/create-invite.api'
import { useLeaveGroupMutation } from '../../../../lib/apis/group/leave-group.api'
import { useAddMemberMutation } from '../../../../lib/apis/group/add-member.api'
import { useCreateElectionMutation } from '../../../../lib/apis/election/create-election.api'
import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'
import { getInitials } from '@/helper'
import DeleteChatModal from './DeleteChatModal.vue'
import LeaveGroupModal from './LeaveGroupModal.vue'
import ChatMeetingModal from './ChatMeetingModal.vue'
import ChatInviteModal from './ChatInviteModal.vue'
import AddMembersModal from './AddMembersModal.vue'
import ChatCreateElectionModal from './ChatCreateElectionModal.vue'
import { useRouter } from 'vue-router'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  chat: UIChat | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'add-user'): void
  (e: 'chat-deleted'): void
  (e: 'members-added'): void
}>()
const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()
const currentUser = authStore.getUser()

const messageInput = ref('')
const messagesContainer = ref<HTMLElement | null>(null)
const isTyping = ref(false)
const showOptionsMenu = ref(false)
const optimisticMessages = ref<MessageWithDetails[]>([])
const currentConversationId = ref<string | undefined>(undefined)

// Delete modal state
const isDeleteModalOpen = ref(false)

// Leave Group modal state
const isLeaveGroupModalOpen = ref(false)
const isLeavingGroup = ref(false)

// Meeting modal state
const isMeetingModalOpen = ref(false)
const isCreatingMeeting = ref(false)

// Invite modal state
const isInviteModalOpen = ref(false)
const isCreatingInvite = ref(false)
const inviteGroupId = ref('')
const groupId = ref('')

// Add Members modal state
const isAddMembersModalOpen = ref(false)
const isAddingMembers = ref(false)

// Create Election modal state
const isCreateElectionModalOpen = ref(false)

// Toast state
const toast = reactive({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

// Show toast notification
const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

// Computed property to check if chat is direct
const isDirectChat = computed(() => {
  return props.chat?.type === 'direct'
})

// Get group members from chat
const groupMembers = computed(() => {
  if (!props.chat?.members) return []
  return props.chat.members.map(m => ({
    _id: m._id,
    name: m.name,
    avatar: m.avatar,
    email: '',
    status: m.status || 'offline' as const
  }))
})

// Filter out current user for invite selection
const availableInviteUsers = computed(() => {
  return groupMembers.value.filter(m => m._id !== currentUser?._id)
})

// Computed property for group ID with null safety
const chatGroupId = computed(() => {
  if (!props.chat?.groupId) return ''
  return typeof props.chat.groupId === 'object' ? props.chat.groupId._id : props.chat.groupId
})

// Delete chat mutation
const deleteChatMutation = useDeleteChatMutation()

// Leave group mutation
const leaveGroupMutation = useLeaveGroupMutation()

// Create meeting mutation
const createMeetingMutation = useCreateMeetingMutation()

// Create invite mutation
const createInviteMutation = useCreateInviteMutation()

// Add member mutation
const addMemberMutation = useAddMemberMutation()

// Create election mutation
const createElectionMutation = useCreateElectionMutation()

// Handle delete chat confirmation
const confirmDeleteChat = async () => {
  if (!props.chat) return
  
  try {
    await deleteChatMutation.mutateAsync(props.chat._id)
    showToast('Chat deleted successfully', 'success')
    isDeleteModalOpen.value = false
    // Emit event to parent to clear selected chat and refresh list
    emit('chat-deleted')
  } catch (error) {
    console.error('Failed to delete chat:', error)
    showToast('Failed to delete chat', 'error')
  }
}

// Handle leave group confirmation
const confirmLeaveGroup = async () => {
  const groupId = chatGroupId.value
  if (!groupId) return
  
  isLeavingGroup.value = true
  try {
    await leaveGroupMutation.mutateAsync(groupId)
    showToast('You have left the group successfully', 'success')
    isLeaveGroupModalOpen.value = false
    // Emit event to parent to clear selected chat and refresh list
    emit('chat-deleted')
  } catch (error) {
    console.error('Failed to leave group:', error)
    showToast('Failed to leave group', 'error')
  } finally {
    isLeavingGroup.value = false
  }
}

// Open leave group modal
const openLeaveGroupModal = () => {
  showOptionsMenu.value = false
  isLeaveGroupModalOpen.value = true
}

// Handle create meeting
const handleCreateMeeting = async (data: { groupId: string; location: string; time: MeetingTime; invited?: string[]; notes?: string }) => {
  isCreatingMeeting.value = true
  try {
    await createMeetingMutation.mutateAsync(data)
    showToast('Meeting scheduled successfully', 'success')
    isMeetingModalOpen.value = false
  } catch (error) {
    console.error('Failed to create meeting:', error)
    showToast('Failed to schedule meeting', 'error')
  } finally {
    isCreatingMeeting.value = false
  }
}

// Handle create invite
const handleCreateInvite = async (data: { groupId: string; receiverIds: string[]; message?: string }) => {
  isCreatingInvite.value = true
  try {
    // Create invites for each selected user
    for (const receiverId of data.receiverIds) {
      await createInviteMutation.mutateAsync({
        groupId: data.groupId,
        receiverId,
        ...(data.message ? { message: data.message } : {})
      })
    }
    showToast('Invite(s) sent successfully', 'success')
    isInviteModalOpen.value = false
  } catch (error) {
    console.error('Failed to create invite:', error)
    showToast('Failed to send invite(s)', 'error')
  } finally {
    isCreatingInvite.value = false
  }
}

// Open meeting modal
const openMeetingModal = () => {
  showOptionsMenu.value = false
  isMeetingModalOpen.value = true
}

// Open invite modal
const openInviteModal = () => {
  showOptionsMenu.value = false
  inviteGroupId.value = chatGroupId.value
  isInviteModalOpen.value = true
}

// Open add members modal
const openAddMembersModal = () => {
  showOptionsMenu.value = false
  groupId.value = chatGroupId.value
  isAddMembersModalOpen.value = true
}

// Open create election modal
const openCreateElectionModal = () => {
  showOptionsMenu.value = false
  isCreateElectionModalOpen.value = true
}

// Handle add members
const handleAddMembers = async (data: { groupId: string; userIds: string[] }) => {
  isAddingMembers.value = true
  try {
    await addMemberMutation.mutateAsync({
      groupId: data.groupId,
      users: data.userIds
    })
    showToast('Member(s) added successfully', 'success')
    isAddMembersModalOpen.value = false
    emit('members-added')
  } catch (error) {
    console.error('Failed to add members:', error)
    showToast('Failed to add member(s)', 'error')
  } finally {
    isAddingMembers.value = false
  }
}

// Handle create election
const handleCreateElection = async (data: { groupId: string; date_from: string; date_to: string }) => {
  try {
    await createElectionMutation.mutateAsync(data)
    showToast('Election created successfully', 'success')
    isCreateElectionModalOpen.value = false
  } catch (error) {
    console.error('Failed to create election:', error)
    showToast('Failed to create election', 'error')
  }
}

const getOtherParticipantId = computed(() => {
  if (props.chat?.type === 'direct' && props.chat.members) {
    // Find the other participant (not current user)
    const otherParticipant = props.chat.members.find(member => member._id !== currentUser?._id)
    console.log("otherParticipant >>", otherParticipant)
    console.log("otherParticipant._id >>", otherParticipant?._id)
    console.log("typeof otherParticipant._id >>", typeof otherParticipant?._id)

    if (otherParticipant?._id) {
      // Convert to string if it's an object
      const id = typeof otherParticipant._id === 'object'
        ? otherParticipant._id.toString()
        : String(otherParticipant._id)
      console.log("final id >>", id)
      return id
    }
  }
  return null
})

// Navigate to user profile for direct chats
const viewMoreDetails = () => {
  const otherParticipantId = getOtherParticipantId.value
  console.log("viewMoreDetails - otherParticipantId:", otherParticipantId)
  console.log("viewMoreDetails - typeof otherParticipantId:", typeof otherParticipantId)

  if (!otherParticipantId) {
    showOptionsMenu.value = false
    return
  }

  // Ensure it's a string before routing
  const idString = String(otherParticipantId)
  console.log("viewMoreDetails - idString:", idString)

  router.push(`/user/${idString}`)
  showOptionsMenu.value = false
}

// Computed property for chat ID with null safety
const chatIdValue = computed(() => props.chat?._id)

// Watch for chat changes and update conversationId
watch(
  chatIdValue,
  (newId, oldId) => {
    console.log('[ChatWindow] Chat changed:', { oldId, newId })
    currentConversationId.value = newId
    
    // Clear optimistic messages and input when switching chats
    if (newId !== oldId) {
      optimisticMessages.value = []
      messageInput.value = ''
      console.log('[ChatWindow] Cleared optimistic messages and input')
    }
  },
  { immediate: true }
)

// Use Vue Query for fetching messages - uses refetch when conversationId changes
const { data: apiMessages, isLoading: isMessagesLoading } = useMessages(currentConversationId)

// Combine API messages with optimistic messages
const messages = computed<MessageWithDetails[]>(() => {
  return [...optimisticMessages.value, ...(apiMessages.value || [])]
})

const groupedMessages = computed<Record<string, MessageWithDetails[]>>(() => {
  const groups: Record<string, MessageWithDetails[]> = {}

  messages.value.forEach((message) => {
    const date = formatDateHeader(new Date(message.createdAt as string))
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(message)
  })

  return groups
})

// Helper method to get typed message for template
const getMessageContent = (message: MessageWithDetails): string => {
  return message.text || (message as any).content || ''
}

const isOwnMessage = (message: MessageWithDetails): boolean => {
  return !!message.isOwnMessage
}

const getMessageTime = (message: MessageWithDetails): string => {
  return formatMessageTime(message.createdAt as string)
}

const formatDateHeader = (date: Date): string => {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (date.toDateString() === today.toDateString()) {
    return 'Today'
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday'
  } else {
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
    })
  }
}

const formatMessageTime = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const { sendMessage: sendMessageApi } = useSendMessage()

const sendMessage = async () => {
  if (!messageInput.value.trim() || !props.chat) return

  const content = messageInput.value.trim()
  const chatId = props.chat._id

  // Store the input value for potential retry
  const failedContent = messageInput.value
  messageInput.value = ''

  try {
    // Send to API - cache refetch will update the UI
    await sendMessageApi({
      conversationId: chatId,
      type: 'text',
      text: content,
    })
  } catch (error) {
    console.error('Failed to send message:', error)
    // Restore input on failure
    messageInput.value = failedContent
  }
}

const toggleMembersSidebar = () => {
  // Emit event to parent to toggle sidebar
}

const toggleOptionsMenu = () => {
  showOptionsMenu.value = !showOptionsMenu.value
}

// Close menu on escape key
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && showOptionsMenu.value) {
    showOptionsMenu.value = false
  }
}

// Scroll to bottom when messages change
watch(
  () => [apiMessages.value, optimisticMessages.value.length],
  async () => {
    await scrollToBottom()
  },
  { deep: true }
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
/* Toast transitions */
.toast-enter-active {
  animation: slideInRight 0.3s ease-out;
}

.toast-leave-active {
  animation: slideOutRight 0.3s ease-in;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOutRight {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}
</style>

