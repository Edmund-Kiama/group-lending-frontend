<template>
  <div class="flex flex-col h-full w-full bg-background">
    <!-- Loading State -->
    <div v-if="loading" class="flex-1 flex items-center justify-center">
      <div class="text-center">
        <i class="pi pi-spin pi-spinner text-accent text-4xl mb-4"></i>
        <p class="text-secondary">Loading group details...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="isError" class="flex-1 flex flex-col items-center justify-center p-8">
      <i class="pi pi-exclamation-triangle text-red-500 text-5xl mb-4"></i>
      <h2 class="text-2xl font-medium text-primary mb-2">Error Loading Group</h2>
      <p class="text-secondary mb-4">{{ getErrorMessage() }}</p>
      <button
        @click="goBack"
        class="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-600 transition-colors"
      >
        <i class="pi pi-arrow-left mr-2"></i>
        Back to Chat
      </button>
    </div>

    <!-- Group Details Content -->
    <template v-else-if="group">
      <!-- Header -->
      <div class="bg-popover/20 border-b border-muted">
        <div class="flex items-center gap-4 px-4 py-4">
          <button
            @click="goBack"
            class="p-2 rounded-full hover:bg-secondary-100 transition-colors"
            aria-label="Go back"
          >
            <i class="pi pi-arrow-left text-secondary text-xl"></i>
          </button>
          <div class="flex items-center gap-3">
            <img
              :src="group.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(group.name)}&background=random`"
              :alt="group.name"
              class="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <h1 class="text-xl font-semibold text-primary">{{ group.name }}</h1>
              <p class="text-sm text-secondary">{{ group.memberCount }} members</p>
            </div>
          </div>
          <div class="ml-auto flex items-center gap-2">
            <button
              v-if="group.isCreator"
              @click="showDeleteModal = true"
              class="p-2 rounded-full hover:bg-red-100 text-red-500 transition-colors"
              aria-label="Delete group"
            >
              <i class="pi pi-trash text-xl"></i>
            </button>
            <button
              v-if="group.isMember && !group.isCreator"
              @click="showLeaveModal = true"
              class="p-2 rounded-full hover:bg-orange-100 text-orange-500 transition-colors"
              aria-label="Leave group"
            >
              <i class="pi pi-sign-out text-xl"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Scrollable Content -->
      <div class="flex-1 overflow-y-auto p-4 space-y-6">
        <!-- Group Info Section -->
        <div class="bg-popover/20 rounded-lg border border-muted p-4">
          <h2 class="text-lg font-medium text-primary mb-3">Group Info</h2>
          
          <!-- Description -->
          <div class="mb-4">
            <p class="text-sm text-secondary mb-1">Description</p>
            <p class="text-primary">{{ group.description || 'No description provided' }}</p>
          </div>

          <!-- Created By -->
          <div class="mb-4">
            <p class="text-sm text-secondary mb-1">Created by</p>
            <div class="flex items-center gap-2">
              <img
                :src="group.createdBy?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(group.createdBy?.name || 'Unknown')}&background=random`"
                :alt="group.createdBy?.name"
                class="w-6 h-6 rounded-full"
              />
              <span class="text-primary">{{ group.createdBy?.name || 'Unknown' }}</span>
            </div>
          </div>

          <!-- Created At -->
          <div>
            <p class="text-sm text-secondary mb-1">Created on</p>
            <p class="text-primary">{{ formatDate(group.createdAt as string) }}</p>
          </div>
        </div>

        <!-- Members Section -->
        <div class="bg-popover/20 rounded-lg border border-muted p-4">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-medium text-primary">Members</h2>
            <span class="px-2 py-1 bg-muted text-secondary text-xs rounded-full">
              {{ group.memberCount }}
            </span>
          </div>

          <!-- Admin (Creator) -->
          <div v-if="creatorMember" class="mb-4">
            <p class="text-xs text-secondary uppercase tracking-wide mb-2">Admin</p>
            <div class="flex items-center justify-between p-2 bg-accent/10 rounded-lg">
              <div class="flex items-center gap-3">
                <img
                  :src="creatorMember.user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(creatorMember.user?.name || 'Unknown')}&background=7c3aed&color=fff`"
                  :alt="creatorMember.user?.name"
                  class="w-10 h-10 rounded-full"
                />
                <div>
                  <p class="font-medium text-primary">{{ creatorMember.user?.name }}</p>
                  <p class="text-xs text-secondary">{{ creatorMember.user?.email }}</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">Admin</span>
              </div>
            </div>
          </div>

          <!-- Members List -->
          <div v-if="regularMembers.length > 0">
            <p class="text-xs text-secondary uppercase tracking-wide mb-2">Members</p>
            <div class="space-y-2">
              <div
                v-for="member in regularMembers"
                :key="member._id"
                class="flex items-center justify-between p-2 hover:bg-muted/50 rounded-lg transition-colors"
              >
                <div class="flex items-center gap-3">
                  <img
                    :src="member.user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.user?.name || 'Unknown')}&background=random`"
                    :alt="member.user?.name"
                    class="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p class="font-medium text-primary">{{ member.user?.name }}</p>
                    <p class="text-xs text-secondary">{{ member.user?.email }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <span
                    :class="[
                      'w-2 h-2 rounded-full',
                      member.user?.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    ]"
                  ></span>
                  <span class="text-xs text-secondary capitalize">{{ member.user?.status || 'offline' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="text-center py-4 text-secondary">
            <i class="pi pi-users text-3xl mb-2"></i>
            <p>No other members</p>
          </div>
        </div>

        <!-- Group Actions Section -->
        <div v-if="group.isMember && !group.isCreator" class="bg-popover rounded-lg border border-red-200 p-4">
          <h2 class="text-lg font-medium text-red-600 mb-3">Danger Zone</h2>
          <p class="text-sm text-secondary mb-4">
            If you leave this group, you will no longer be able to see messages or participate in activities.
          </p>
          <button
            @click="showLeaveModal = true"
            class="w-full px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
          >
            <i class="pi pi-sign-out mr-2"></i>
            Leave Group
          </button>
        </div>

        <!-- Meetings Section -->
        <div class="bg-popover/20 rounded-lg border border-muted p-4">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-medium text-primary">Meetings</h2>
            <router-link
              v-if="group.isMember"
              :to="`/meetings?groupId=${group._id}`"
              class="text-sm text-accent hover:underline"
            >
              View All
            </router-link>
          </div>

          <!-- Loading State -->
          <div v-if="meetingsLoading" class="flex items-center justify-center py-4">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-accent"></div>
          </div>

          <!-- Meetings List -->
          <div v-else-if="groupMeetings.length > 0" class="space-y-2">
            <div
              v-for="meeting in groupMeetings"
              :key="meeting._id"
              class="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <i class="pi pi-calendar text-accent"></i>
                </div>
                <div>
                  <p class="font-medium text-primary">{{ meeting.location }}</p>
                  <p class="text-xs text-secondary">{{ formatMeetingDate(meeting.time.from) }} at {{ formatMeetingTime(meeting.time.from) }}</p>
                </div>
              </div>
              <span
                :class="[
                  'px-2 py-1 text-xs rounded-full',
                  getMeetingStatus(meeting.time.from, meeting.time.to) === 'active' ? 'bg-green-100 text-green-600' :
                  getMeetingStatus(meeting.time.from, meeting.time.to) === 'upcoming' ? 'bg-blue-100 text-blue-600' :
                  'bg-gray-100 text-gray-600'
                ]"
              >
                {{ getMeetingStatus(meeting.time.from, meeting.time.to) === 'active' ? 'Active' :
                   getMeetingStatus(meeting.time.from, meeting.time.to) === 'upcoming' ? 'Upcoming' : 'Past' }}
              </span>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="text-center py-4 text-secondary">
            <i class="pi pi-calendar text-3xl mb-2"></i>
            <p>No meetings scheduled</p>
          </div>
        </div>

        <!-- Elections Section -->
        <div class="bg-popover/20 rounded-lg border border-muted p-4">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-medium text-primary">Elections</h2>
            <router-link
              v-if="group.isMember"
              :to="`/elections?groupId=${group._id}`"
              class="text-sm text-accent hover:underline"
            >
              View All
            </router-link>
          </div>

          <!-- Loading State -->
          <div v-if="electionsLoading" class="flex items-center justify-center py-4">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-accent"></div>
          </div>

          <!-- Elections List -->
          <div v-else-if="groupElections.length > 0" class="space-y-2">
            <div
              v-for="election in groupElections"
              :key="election._id"
              class="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <i class="pi pi-bars text-purple-600"></i>
                </div>
                <div>
                  <p class="font-medium text-primary">{{ formatElectionDate(election.date_from) }} - {{ formatElectionDate(election.date_to) }}</p>
                  <p class="text-xs text-secondary">{{ election.positionCount || 0 }} positions</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span
                  :class="[
                    'px-2 py-1 text-xs rounded-full',
                    getElectionStatus(election.date_from, election.date_to) === 'active' ? 'bg-green-100 text-green-600' :
                    getElectionStatus(election.date_from, election.date_to) === 'upcoming' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-600'
                  ]"
                >
                  {{ getElectionStatus(election.date_from, election.date_to) === 'active' ? 'Active' :
                     getElectionStatus(election.date_from, election.date_to) === 'upcoming' ? 'Upcoming' : 'Ended' }}
                </span>
                <!-- 3-dot menu for election actions -->
                <div class="relative" v-if="group.isMember">
                  <button
                    @click.stop="toggleElectionMenu(election._id)"
                    class="p-1.5 rounded-full  hover:bg-secondary/20 text-secondary transition-colors"
                  >
                    <i class="pi pi-ellipsis-v"></i>
                  </button>
                  <!-- Dropdown menu -->
                  <div
                    v-if="activeElectionMenu === election._id"
                    class="absolute right-0 top-full mt-1 w-48 bg-popover border border-muted rounded-lg shadow-lg py-1 z-10"
                  >
                    <button
                      @click="handleAddPosition(election._id)"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2"
                    >
                      <i class="pi pi-plus-circle text-accent"></i>
                      Add Position
                    </button>
                    <button
                      @click="handleNominateMember(election._id)"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2"
                    >
                      <i class="pi pi-user-plus text-green-600"></i>
                      Nominate Member
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="text-center py-4 text-secondary">
            <i class="pi pi-bars text-3xl mb-2"></i>
            <p>No elections</p>
          </div>
        </div>
      </div>

      <!-- Delete Group Modal -->
      <div v-if="showDeleteModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-popover rounded-lg p-6 w-full max-w-md mx-4">
          <h3 class="text-lg font-semibold text-primary mb-2">Delete Group</h3>
          <p class="text-secondary mb-4">
            Are you sure you want to delete "{{ group.name }}"? This action cannot be undone and all members will be removed.
          </p>
          <div class="flex justify-end gap-2">
            <button
              @click="showDeleteModal = false"
              class="px-4 py-2 text-secondary hover:bg-muted rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              @click="handleDeleteGroup"
              :disabled="deleting"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              <i v-if="deleting" class="pi pi-spin pi-spinner mr-2"></i>
              {{ deleting ? 'Deleting...' : 'Delete Group' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Leave Group Modal -->
      <div v-if="showLeaveModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-popover rounded-lg p-6 w-full max-w-md mx-4">
          <h3 class="text-lg font-semibold text-primary mb-2">Leave Group</h3>
          <p class="text-secondary mb-4">
            Are you sure you want to leave "{{ group.name }}"? You will need to be invited again to rejoin.
          </p>
          <div class="flex justify-end gap-2">
            <button
              @click="showLeaveModal = false"
              class="px-4 py-2 text-secondary hover:bg-muted rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              @click="handleLeaveGroup"
              :disabled="leaving"
              class="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50"
            >
              <i v-if="leaving" class="pi pi-spin pi-spinner mr-2"></i>
              {{ leaving ? 'Leaving...' : 'Leave Group' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Create Position Modal -->
      <CreatePositionModal
        :is-open="showCreatePositionModal"
        :election-id="selectedElectionForPosition?.id || ''"
        :election-name="selectedElectionForPosition?.name"
        :loading="createPositionMutation.isPending.value"
        @close="showCreatePositionModal = false; selectedElectionForPosition = null"
        @submit="handleCreatePosition"
      />

      <!-- Nominate Candidate Modal -->
      <NominateCandidateModal
        :is-open="showNominateModal"
        :election-id="selectedElectionForNomination?.id || ''"
        :election-name="selectedElectionForNomination?.name"
        :positions="nominationPositionsList"
        :members="nominationGroupMembersList"
        :existing-candidates="nominationCandidatesList"
        :loading="nominationMutation.isPending.value"
        @close="closeNominateModal"
        @nominate="handleNominateCandidate"
      />

    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQueryClient } from '@tanstack/vue-query'
import type { GroupWithDetails, GroupMemberWithUser, GroupMeeting, ElectionWithDetails, Position, CandidateWithDetails } from '../../../lib/typings/index.typings'
import { useGroupDetails } from '../../../lib/apis/group/get-group-details.api'
import { useDeleteGroupMutation } from '../../../lib/apis/group/delete-group.api'
import { useLeaveGroupMutation } from '../../../lib/apis/group/leave-group.api'
import { useMeetingsByGroup } from '../../../lib/apis/meeting/list-meeting-by-group.api'
import { useElections } from '../../../lib/apis/election/list-elections.api'
import { useElectionPositions, fetchElectionPositions } from '../../../lib/apis/election/get-election-positions.api'
import { useGroupUsers, fetchGroupUsers } from '../../../lib/apis/group/get-group-users.api'
import { useCreatePositionMutation } from '../../../lib/apis/position/create-position.api'
import { useNominateCandidateMutation } from '../../../lib/apis/candidate/nominate-candidate.api'
import { fetchElectionCandidates } from '../../../lib/apis/candidate/get-election-candidates.api'
import CreatePositionModal from './_components/CreatePositionModal.vue'
import NominateCandidateModal from './_components/NominateCandidateModal.vue'

const route = useRoute()
const router = useRouter()

const showDeleteModal = ref(false)
const showLeaveModal = ref(false)
const activeElectionMenu = ref<string | null>(null)
const showCreatePositionModal = ref(false)
const selectedElectionForPosition = ref<{ id: string; name: string } | null>(null)
const showNominateModal = ref(false)
const selectedElectionForNomination = ref<{ id: string; name: string } | null>(null)

// Get group ID from route params
const groupId = computed(() => route.params.groupId as string)

// Use Vue Query for fetching group details
const { 
  data: group, 
  isLoading: loading, 
  isError, 
  error: errorMessage 
} = useGroupDetails(groupId)

// Delete group mutation
const deleteGroupMutation = useDeleteGroupMutation()

// Leave group mutation  
const leaveGroupMutation = useLeaveGroupMutation()

// Fetch meetings for this group
const { 
  data: meetings, 
  isLoading: meetingsLoading 
} = useMeetingsByGroup(groupId.value)

// Fetch all elections and filter by group
const { 
  data: allElections, 
  isLoading: electionsLoading 
} = useElections()

// Create position mutation
const createPositionMutation = useCreatePositionMutation()

// Nominate candidate mutation
const nominationMutation = useNominateCandidateMutation()

// Current nomination election ID - updates when election is selected
const currentNominationElectionId = ref('')
const queryClient = useQueryClient()

// Filter meetings for this group
const groupMeetings = computed(() => {
  return (meetings.value || []).slice(0, 3) // Show up to 3 meetings
})

// Filter elections for this group
const groupElections = computed(() => {
  if (!allElections.value || !group.value) return []
  return allElections.value
    .filter((e: any) => {
      // Backend transforms groupId → group in response, so check both
      const electionGroupId = (e.group as any)?._id || e.group || (e.groupId as any)?._id || e.groupId
      return electionGroupId === groupId.value
    })
    .slice(0, 3) // Show up to 3 elections
})

// Separate creator from regular members
const creatorMember = computed(() => {
  if (!group.value?.members) return null
  return group.value.members.find((m: GroupMemberWithUser) => m.role === 'admin')
})

const regularMembers = computed(() => {
  if (!group.value?.members) return []
  return group.value.members.filter((m: GroupMemberWithUser) => m.role !== 'admin')
})

// Format date helper
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Format meeting date
const formatMeetingDate = (dateStr: string): string => {
  const date = new Date(dateStr)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  if (date.toDateString() === today.toDateString()) {
    return 'Today'
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow'
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }
}

// Format meeting time
const formatMeetingTime = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

// Format election date
const formatElectionDate = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// Get meeting status based on dates
const getMeetingStatus = (from: string, to: string): 'active' | 'upcoming' | 'past' => {
  const now = new Date()
  const fromDate = new Date(from)
  const toDate = new Date(to)
  
  if (now >= fromDate && now <= toDate) return 'active'
  if (now < fromDate) return 'upcoming'
  return 'past'
}

// Get election status based on dates
const getElectionStatus = (from: string, to: string): 'active' | 'upcoming' | 'ended' => {
  const now = new Date()
  const fromDate = new Date(from)
  const toDate = new Date(to)
  
  if (now >= fromDate && now <= toDate) return 'active'
  if (now < fromDate) return 'upcoming'
  return 'ended'
}

// Go back to chat
const goBack = () => {
  router.push('/')
}

// Handle delete group
const handleDeleteGroup = async () => {
  if (!group.value) return
  
  try {
    await deleteGroupMutation.mutateAsync(groupId.value)
    showDeleteModal.value = false
    router.push('/')
  } catch (err) {
    console.error('Error deleting group:', err)
  }
}

// Handle leave group
const handleLeaveGroup = async () => {
  if (!group.value) return
  
  try {
    await leaveGroupMutation.mutateAsync(groupId.value)
    showLeaveModal.value = false
    router.push('/')
  } catch (err) {
    console.error('Error leaving group:', err)
  }
}

// Get error message
const getErrorMessage = () => {
  if (errorMessage.value) {
    return errorMessage.value instanceof Error 
      ? errorMessage.value.message 
      : 'Failed to load group details. Please try again.'
  }
  return 'Failed to load group details. Please try again.'
}

// Computed loading state for buttons
const deleting = computed(() => deleteGroupMutation.isPending.value)
const leaving = computed(() => leaveGroupMutation.isPending.value)

// Toggle election menu
const toggleElectionMenu = (electionId: string) => {
  activeElectionMenu.value = activeElectionMenu.value === electionId ? null : electionId
}

// Handle add position - open modal
const handleAddPosition = (electionId: string) => {
  activeElectionMenu.value = null
  const election = allElections.value?.find((e: any) => e._id === electionId)
  selectedElectionForPosition.value = { 
    id: electionId, 
    name: formatElectionDate(election?.date_from) + ' - ' + formatElectionDate(election?.date_to)
  }
  showCreatePositionModal.value = true
}

// Handle create position submit
const handleCreatePosition = async (data: { electionId: string; position: string }) => {
  try {
    await createPositionMutation.mutateAsync(data)
    showCreatePositionModal.value = false
    selectedElectionForPosition.value = null
  } catch (err) {
    console.error('Error creating position:', err)
  }
}

// Handle nominate member - open modal
const handleNominateMember = async (electionId: string) => {
  activeElectionMenu.value = null
  const election = allElections.value?.find((e: any) => e._id === electionId)
  selectedElectionForNomination.value = { 
    id: electionId, 
    name: formatElectionDate(election?.date_from) + ' - ' + formatElectionDate(election?.date_to)
  }
  
  // Set election ID first to trigger the queries
  currentNominationElectionId.value = electionId
  
  // Force immediate refetch of all related queries to ensure fresh data
  await Promise.all([
    queryClient.refetchQueries({ queryKey: ['elections', electionId, 'positions'] }),
    queryClient.refetchQueries({ queryKey: ['elections', 'positions'] }),
    queryClient.refetchQueries({ queryKey: ['group', nominationElectionGroupId.value, 'users'] }),
    queryClient.refetchQueries({ queryKey: ['candidates', 'election', electionId] }),
    queryClient.refetchQueries({ queryKey: ['elections'] }),
    queryClient.refetchQueries({ queryKey: ['candidates'] }),
  ])
  
  showNominateModal.value = true
}

// Get election groupId for fetching members
const nominationElectionGroupId = computed(() => {
  if (!selectedElectionForNomination.value) return null
  const election = allElections.value?.find((e: any) => e._id === selectedElectionForNomination.value?.id)
  return election?.groupId || election?.group?._id
})

// Close nominate modal
const closeNominateModal = () => {
  showNominateModal.value = false
  selectedElectionForNomination.value = null
}

// Handle nominate candidate
const handleNominateCandidate = async (data: { electionId: string; positionId: string; userId: string }) => {
  try {
    await nominationMutation.mutateAsync(data)
    closeNominateModal()
  } catch (err) {
    console.error('Error nominating candidate:', err)
  }
}

// Close menus when clicking outside
const closeMenus = () => {
  activeElectionMenu.value = null
}

// State for storing fetched nomination data (overrides hook data)
const nominationPositionsList = ref<Position[]>([])
const nominationGroupMembersList = ref<GroupMemberWithUser[]>([])
const nominationCandidatesList = ref<CandidateWithDetails[]>([])
const nominationLoading = ref(false)

// Watch for modal open state to trigger API calls
watch(showNominateModal, async (isOpen) => {
  if (isOpen && currentNominationElectionId.value) {
    nominationLoading.value = true
    try {
      // Fetch positions directly
      const positionsResult = await fetchElectionPositions(currentNominationElectionId.value)
      nominationPositionsList.value = positionsResult
      
      // Fetch group members if group ID is available
      if (nominationElectionGroupId.value) {
        const membersResult = await fetchGroupUsers(nominationElectionGroupId.value)
        nominationGroupMembersList.value = membersResult
      }
      
      // Fetch existing candidates
      const candidatesResult = await fetchElectionCandidates(currentNominationElectionId.value)
      nominationCandidatesList.value = candidatesResult
    } catch (err) {
      console.error('Error fetching nomination data:', err)
    } finally {
      nominationLoading.value = false
    }
  }
})

onMounted(() => {
  document.addEventListener('click', closeMenus)
})

onUnmounted(() => {
  document.removeEventListener('click', closeMenus)
})
</script>

