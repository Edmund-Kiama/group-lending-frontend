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
            <Avatar 
            v-if="group.avatar"
            :avatar="group.avatar"
            :alt="group.avatar"
            :size="'lg'"
            ></Avatar>
            <img
            v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(group.name)}&background=random`"
                :alt="group.name"
                class="w-14 h-14 rounded-full"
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
          <div class="flex item-center w-full justify-between">
            <h2 class="text-lg font-medium text-primary mb-3">Group Info</h2>
            <button
                    v-if="currentUser?.role === 'admin'"
                    @click="openUpdateGroupModal"
                    class="flex items-center gap-3 p-2 text-secondary hover:text-accent cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-pen-to-square w-5 h-5"></i>
                  </button>
          </div>
          
          <!-- Description -->
          <div class="mb-4">
            <p class="text-sm text-secondary mb-1">Description</p>
            <p class="text-primary">{{ group.description || 'No description provided' }}</p>
          </div>

          <!-- Created By -->
          <div class="mb-4">
            <p class="text-sm text-secondary mb-1">Created by</p>
            <div class="flex items-center gap-2">
              <Avatar 
            v-if="group.createdBy.avatar"
            :avatar="group.createdBy.avatar"
            :alt="'avatar'"
            :size="'xs'"
            ></Avatar>
            <img
            v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(group.createdBy.name)}&background=random`"
                :alt="group.createdBy.name"
                class="w-8 h-8 rounded-full"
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
            <div class="flex items-center gap-2">
              <span class="px-2 py-1 bg-muted text-secondary text-xs rounded-full">
              {{ group.memberCount }}
            </span>
            <button
                    v-if="currentUser?.role === 'admin'"
                    @click="openAddMembersModal"
                    class="flex items-center gap-3 p-2 text-secondary hover:text-accent cursor-pointer transition-colors duration250 text-left"
                  >
                    <i class="pi pi-user-plus w-5 h-5"></i>
                  </button>
            </div>
          </div>

          <!-- Admin (Creator) -->
          <div v-if="creatorMember" class="mb-4">
            <p class="text-xs text-secondary uppercase tracking-wide mb-2">Admin</p>
            <div class="flex items-center justify-between p-2 bg-accent/10 rounded-lg">
              <div class="flex items-center gap-3">
                <Avatar 
            v-if="creatorMember.user.avatar"
            :avatar="creatorMember.user.avatar"
            :alt="'avatar'"
            :size="'md'"
            ></Avatar>
            <img
            v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(creatorMember.user.name)}&background=random`"
                :alt="creatorMember.user.name"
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
                  <Avatar 
            v-if="member.user.avatar"
            :avatar="member.user.avatar"
            :alt="'avatar'"
            :size="'md'"
            ></Avatar>
            <img
            v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(member.user.name)}&background=random`"
                :alt="member.user.name"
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
                      member.user?.status === 'online' ? 'bg-accent' : 'bg-gray-400'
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
                  <div class="flex items-center gap-2">
                    <p class="font-medium text-primary">{{ meeting.location }}</p>
                    <!-- Status Tag -->
                    <span
                      :class="[
                        'px-2 py-0.5 text-xs rounded-full font-medium',
                        meeting.userResponse === 'accepted' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        meeting.userResponse === 'declined' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      ]"
                    >
                      {{ meeting.userResponse === 'accepted' ? 'Accepted' : 
                         meeting.userResponse === 'declined' ? 'Declined' : 'Pending' }}
                    </span>
                  </div>
                  <p class="text-xs text-secondary">{{ formatMeetingDate(meeting.time.from) }} at {{ formatMeetingTime(meeting.time.from) }}</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <!-- Meeting status -->
                <span
                  :class="[
                    'px-2 py-1 text-xs rounded-full',
                    getMeetingStatus(meeting.time.from, meeting.time.to) === 'active' ? 'bg-accent/50 text-accent' :
                    getMeetingStatus(meeting.time.from, meeting.time.to) === 'upcoming' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-600'
                  ]"
                >
                  {{ getMeetingStatus(meeting.time.from, meeting.time.to) === 'active' ? 'Active' :
                     getMeetingStatus(meeting.time.from, meeting.time.to) === 'upcoming' ? 'Upcoming' : 'Past' }}
                </span>
                <!-- 3-dot menu for meeting actions -->
                <div class="relative" v-if="group.isMember">
                  <button
                    @click.stop="toggleMeetingMenu(meeting._id)"
                    class="p-1.5 rounded-full hover:bg-secondary/20 text-secondary transition-colors"
                  >
                    <i class="pi pi-ellipsis-v"></i>
                  </button>
                  <!-- Dropdown menu -->
                  <div
                    v-if="activeMeetingMenu === meeting._id"
                    class="absolute right-0 top-full mt-1 w-48 bg-popover border border-muted rounded-lg shadow-lg py-1 z-10"
                  >
                    <button
                      @click="handleViewMeetingDetails(meeting)"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2"
                    >
                      <i class="pi pi-eye text-accent"></i>
                      View Details
                    </button>
                    <button
                     
                      @click.stop="handleMeetingRespond(meeting._id, 'accepted')"
                      :disabled="meetingRespondingId === meeting._id && meetingRespondingAction === 'accept'"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2 disabled:opacity-50"
                    >
                      <i v-if="meetingRespondingId === meeting._id && meetingRespondingAction === 'accept'" class="pi pi-spin pi-spinner text-green-500"></i>
                      <i v-else class="pi pi-check text-green-500"></i>
                      {{ meetingRespondingId === meeting._id && meetingRespondingAction === 'accept' ? 'Accepting...' : 'Accept' }}
                    </button>
                    <button
                     
                      @click.stop="handleMeetingRespond(meeting._id, 'declined')"
                      :disabled="meetingRespondingId === meeting._id && meetingRespondingAction === 'decline'"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2 disabled:opacity-50"
                    >
                      <i v-if="meetingRespondingId === meeting._id && meetingRespondingAction === 'decline'" class="pi pi-spin pi-spinner text-red-500"></i>
                      <i v-else class="pi pi-times text-red-500"></i>
                      {{ meetingRespondingId === meeting._id && meetingRespondingAction === 'decline' ? 'Declining...' : 'Decline' }}
                    </button>
                  </div>
                </div>
              </div>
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
                    election.status === 'active' ? 'bg-accent/30 text-accent' :
                    election.status === 'upcoming' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-600'
                  ]"
                >
                  {{ election.status === 'active' ? 'Active' :
                     election.status === 'upcoming' ? 'Upcoming' : 'Ended' }}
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
                      @click="handleViewElectionDetails(election)"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2"
                    >
                      <i class="pi pi-eye text-accent"></i>
                      View Details
                    </button>
                    <button
                      @click="handleVote(election._id)"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2"
                    >
                      <i class="pi pi-check-square text-accent"></i>
                      Vote
                    </button>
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
                      <i class="pi pi-user-plus text-accent"></i>
                      Nominate Member
                    </button>
                    <button
                      @click="handleDeleteElection(election._id)"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2"
                    >
                      <i class="pi pi-trash text-red-500"></i>
                      Delete Election
                    </button>
                    <button
                      @click="handleEndElection(election._id)"
                      class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-muted flex items-center gap-2"
                    >
                      <i class="pi pi-stop-circle text-orange-500"></i>
                      End Election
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
      <DeleteGroupModal
        :is-open="showDeleteModal"
        :group-id="groupId"
        :group-name="group?.name || ''"
        :loading="deleting"
        @close="showDeleteModal = false"
        @delete="handleDeleteGroupSubmit"
      />

      <!-- Leave Group Modal -->
      <LeaveGroupModal
        :is-open="showLeaveModal"
        :group-id="groupId"
        :group-name="group?.name || ''"
        :loading="leaving"
        @close="showLeaveModal = false"
        @leave="handleLeaveGroupSubmit"
      />

      <!-- Create Position Modal -->
      <CreatePositionModal
        :is-open="showCreatePositionModal"
        :election-id="selectedElectionForPosition?.id || ''"
        :election-name="selectedElectionForPosition?.name"
        :loading="createPositionMutation.isPending.value"
        @close="showCreatePositionModal = false; selectedElectionForPosition = null"
        @submit="handleCreatePosition"
      />

    <!-- Add Members Modal -->
    <AddMembersModal
      :is-open="isAddMembersModalOpen"
      :group-id="groupId"
      :group-name="group?.name || ''"
      :group-avatar="group?.avatar"
      :loading="isAddingMembers"
      @close="isAddMembersModalOpen = false"
      @submit="handleAddMembers"
    />

    <!-- Update Group Modal -->
    <UpdateGroupModal
      :is-open="isUpdateGroupModalOpen"
      :group-id="groupId"
      :group-name="group?.name || ''"
      :group-avatar="group?.avatar"
      :current-name="group?.name"
      :current-description="group?.description"
      :loading="isUpdatingGroup"
      @close="isUpdateGroupModalOpen = false"
      @submit="handleUpdateGroup"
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

      <!-- End Election Modal -->
      <DeleteElectionModal
        :is-open="showDeleteElectionModal"
        :election-id="selectedElectionForDelete?.id || ''"
        :election-name="selectedElectionForDelete?.name"
        :loading="deleteElectionMutation.isPending.value"
        @close="showDeleteElectionModal = false; selectedElectionForDelete = null"
        @delete="handleDeleteElectionSubmit"
      />

      <!-- End Election Modal -->
      <EndElectionModal
        :is-open="showEndElectionModal"
        :election-id="selectedElectionForEnd?.id || ''"
        :election-name="selectedElectionForEnd?.name"
        :loading="endElectionMutation.isPending.value"
        @close="showEndElectionModal = false; selectedElectionForEnd = null"
        @end="handleEndElectionSubmit"
      />

      <!-- Vote Modal -->
      <VoteModal
        :is-open="showVoteModal"
        :election-id="selectedElectionForVote?.id || ''"
        :election-name="selectedElectionForVote?.name"
        :positions="votePositionsList"
        :candidates="voteCandidatesList"
        :loading="castVoteMutation.isPending.value"
        @close="closeVoteModal"
        @vote="handleVoteSubmit"
      />

      <!-- Election Detail Modal -->
      <ElectionDetailModal
        :is-open="showElectionDetailModal"
        :election="selectedElectionForDetail"
        :results="electionResults"
        :loading="deleteElectionMutation.isPending.value"
        @close="closeElectionDetailModal"
        @add-position="handleAddPosition"
        @vote="handleVoteFromDetail"
        @delete-election="handleDeleteElectionFromDetail"
      />

      <!-- Meeting Detail Modal -->
      <MeetingDetailModal
        :is-open="showMeetingDetailModal"
        :meeting="selectedMeetingForDetail"
        :loading="meetingDetailLoading"
        @close="closeMeetingDetailModal"
        @respond="handleMeetingRespond"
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

    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQueryClient } from '@tanstack/vue-query'
import type { GroupWithDetails, GroupMemberWithUser, GroupMeeting, ElectionWithDetails, Position, CandidateWithDetails } from '../../../lib/typings/index.typings'
import { useGroupDetails } from '../../../lib/apis/group/get-group-details.api'
import { useDeleteGroupMutation } from '../../../lib/apis/group/delete-group.api'
import { useLeaveGroupMutation } from '../../../lib/apis/group/leave-group.api'
import { useMeetingsByGroup } from '../../../lib/apis/meeting/list-meeting-by-group.api'
import { useElections } from '../../../lib/apis/election/list-elections.api'
import { useElectionsByGroup } from '../../../lib/apis/election/get-elections-by-group.api'
import { useElectionPositions, fetchElectionPositions } from '../../../lib/apis/election/get-election-positions.api'
import { useGroupUsers, fetchGroupUsers } from '../../../lib/apis/group/get-group-users.api'
import { useCreatePositionMutation } from '../../../lib/apis/position/create-position.api'
import { useNominateCandidateMutation } from '../../../lib/apis/candidate/nominate-candidate.api'
import { fetchElectionCandidates } from '../../../lib/apis/candidate/get-election-candidates.api'
import { useDeleteElectionMutation } from '../../../lib/apis/election/delete-election.api'
import { useEndElectionMutation } from '../../../lib/apis/election/end-election.api'
import { useCastVoteMutation } from '../../../lib/apis/vote/cast-vote.api'
import { useCastBulkVoteMutation, type BulkVoteRequest } from '../../../lib/apis/vote/cast-bulk-vote.api'
import { useElectionById, fetchElectionById } from '../../../lib/apis/election/get-election-by-id.api'
import { useVotesByElection, fetchVotesByElection } from '../../../lib/apis/vote/get-votes-by-election.api'
import { useMeetingResponseMutation } from '../../../lib/apis/meeting/meeting-response.api'
import { useMeetingById, fetchMeetingById } from '../../../lib/apis/meeting/list-meeting-by-id.api'
import { useAddMemberMutation } from '../../../lib/apis/group/add-member.api'
import { useUpdateGroupDetails } from '../../../lib/apis/group/update-group-details.api'
import { useUploadGroupAvatar } from '../../../lib/apis/group/upload-group-avatar.api'
import type { MeetingWithDetails } from '../../../lib/typings/index.typings'
import CreatePositionModal from './_components/CreatePositionModal.vue'
import NominateCandidateModal from './_components/NominateCandidateModal.vue'
import DeleteElectionModal from './_components/DeleteElectionModal.vue'
import VoteModal from './_components/VoteModal.vue'
import ElectionDetailModal from '../election-page/_components/ElectionDetailModal.vue'
import EndElectionModal from '../election-page/_components/EndElectionModal.vue'
import MeetingDetailModal from './_components/MeetingDetailModal.vue'
import AddMembersModal from './_components/AddMembersModal.vue'
import UpdateGroupModal from './_components/UpdateGroupModal.vue'
import DeleteGroupModal from './_components/DeleteGroupModal.vue'
import LeaveGroupModal from './_components/LeaveGroupModal.vue'
import { useAuthStore } from '@/stores/auth.store'
import Avatar from '@/components/ui/Avatar.vue'
import { getInitials } from '@/helper'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const currentUser = authStore.getUser()

const showDeleteModal = ref(false)
const showLeaveModal = ref(false)
const activeElectionMenu = ref<string | null>(null)
const showCreatePositionModal = ref(false)
const selectedElectionForPosition = ref<{ id: string; name: string } | null>(null)
const showNominateModal = ref(false)
const selectedElectionForNomination = ref<{ id: string; name: string } | null>(null)
const showDeleteElectionModal = ref(false)
const selectedElectionForDelete = ref<{ id: string; name: string } | null>(null)
const showEndElectionModal = ref(false)
const selectedElectionForEnd = ref<{ id: string; name: string } | null>(null)
const showVoteModal = ref(false)
const selectedElectionForVote = ref<{ id: string; name: string } | null>(null)
const showElectionDetailModal = ref(false)
const selectedElectionForDetail = ref<ElectionWithDetails | null>(null)
const showMeetingDetailModal = ref(false)
const selectedMeetingForDetail = ref<MeetingWithDetails | null>(null)
const activeMeetingMenu = ref<string | null>(null)
const meetingRespondingId = ref<string | null>(null)
const meetingRespondingAction = ref<'accept' | 'decline' | null>(null)
const meetingDetailLoading = ref(false)

// Add Members Modal state
const isAddMembersModalOpen = ref(false)
const isAddingMembers = ref(false)

// Update Group Modal state
const isUpdateGroupModalOpen = ref(false)
const isUpdatingGroup = ref(false)

// Add member mutation
const addMemberMutation = useAddMemberMutation()

// Update group details mutation
const updateGroupDetailsMutation = useUpdateGroupDetails({
  onSuccess: () => {
    showToast('Group updated successfully', 'success')
    queryClient.invalidateQueries({ queryKey: ['group', groupId.value, 'details'] })
    queryClient.invalidateQueries({ queryKey: ['groups'] })
  },
  onError: (error: any) => {
    console.error('Error updating group:', error)
    showToast(error?.response?.data?.message || 'Failed to update group', 'error')
  }
})

// Upload group avatar mutation
const uploadGroupAvatarMutation = useUploadGroupAvatar({
  onSuccess: () => {
    showToast('Group avatar updated successfully', 'success')
    queryClient.invalidateQueries({ queryKey: ['group', groupId.value, 'details'] })
    queryClient.invalidateQueries({ queryKey: ['groups'] })
  },
  onError: (error: any) => {
    console.error('Error uploading avatar:', error)
    showToast(error?.response?.data?.message || 'Failed to upload avatar', 'error')
  }
})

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

// Fetch elections for this group only (more efficient)
const { 
  data: allElections, 
  isLoading: electionsLoading 
} = useElectionsByGroup(groupId.value)

// Create position mutation
const createPositionMutation = useCreatePositionMutation()

// Nominate candidate mutation
const nominationMutation = useNominateCandidateMutation()

// End election mutation
const deleteElectionMutation = useDeleteElectionMutation()

// End election mutation
const endElectionMutation = useEndElectionMutation()

// Cast vote mutation
const castVoteMutation = useCastVoteMutation()

// Cast bulk vote mutation
const castBulkVoteMutation = useCastBulkVoteMutation()

// Meeting response mutation
const meetingResponseMutation = useMeetingResponseMutation()

// Current nomination election ID - updates when election is selected
const currentNominationElectionId = ref('')
const queryClient = useQueryClient()

// Filter meetings for this group and add userResponse
const groupMeetings = computed(() => {
  const rawMeetings = (meetings.value || []).slice(0, 3)

  return rawMeetings.map((meeting: any) => {

    const userInvite = meeting.invited?.find((inv: any) => {

      return inv.userId?._id === currentUser._id
    })

    return {
      ...meeting,
      userResponse: userInvite?.status || "pending",
    }
  })
})

// Elections for this group (already filtered by API)
const groupElections = computed(() => {
  if (!allElections.value || !group.value) return []
  return allElections.value.slice(0, 3) // Show up to 3 elections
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

// Go back to chat
const goBack = () => {
  router.push('/')
}

// Handle delete group from modal
const handleDeleteGroupSubmit = async () => {
  try {
    await deleteGroupMutation.mutateAsync(groupId.value)
    showDeleteModal.value = false
    showToast('Group deleted successfully', 'success')
    router.push('/')
  } catch (err) {
    console.error('Error deleting group:', err)
    showToast('Failed to delete group', 'error')
  }
}

// Handle leave group from modal
const handleLeaveGroupSubmit = async () => {
  try {
    await leaveGroupMutation.mutateAsync(groupId.value)
    showLeaveModal.value = false
    showToast('You have left the group successfully', 'success')
    router.push('/')
  } catch (err) {
    console.error('Error leaving group:', err)
    showToast('Failed to leave group', 'error')
  }
}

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
    showToast('Position created successfully!', 'success')
  } catch (err) {
    console.error('Error creating position:', err)
    showToast('Failed to create position', 'error')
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

// Close vote modal
const closeVoteModal = () => {
  showVoteModal.value = false
  selectedElectionForVote.value = null
}

// Handle nominate candidate
const handleNominateCandidate = async (data: { electionId: string; positionId: string; userId: string }) => {
  try {
    await nominationMutation.mutateAsync(data)
    closeNominateModal()
    showToast('Candidate nominated successfully!', 'success')
  } catch (err) {
    console.error('Error nominating candidate:', err)
    showToast('Failed to nominate candidate', 'error')
  }
}

// Handle delete election - open modal
const handleDeleteElection = (electionId: string) => {
  activeElectionMenu.value = null
  const election = allElections.value?.find((e: any) => e._id === electionId)
  selectedElectionForDelete.value = { 
    id: electionId, 
    name: formatElectionDate(election?.date_from) + ' - ' + formatElectionDate(election?.date_to)
  }
  showDeleteElectionModal.value = true
}

// Handle delete election submit
const handleDeleteElectionSubmit = async (data: { electionId: string }) => {
  try {
    await deleteElectionMutation.mutateAsync(data.electionId)
    showDeleteElectionModal.value = false
    selectedElectionForDelete.value = null
    showToast('Election Deleted successfully', 'success')
  } catch (err) {
    console.error('Error deleting election:', err)
    showToast('Failed to delete election', 'error')
  }
}

// Handle end election - open modal
const handleEndElection = (electionId: string) => {
  activeElectionMenu.value = null
  const election = allElections.value?.find((e: any) => e._id === electionId)
  selectedElectionForEnd.value = { 
    id: electionId, 
    name: formatElectionDate(election?.date_from) + ' - ' + formatElectionDate(election?.date_to)
  }
  showEndElectionModal.value = true
}

// Handle end election submit
const handleEndElectionSubmit = async (data: { electionId: string }) => {
  try {
    await endElectionMutation.mutateAsync(data.electionId)
    showEndElectionModal.value = false
    selectedElectionForEnd.value = null
    showToast('Election ended successfully with results calculated!', 'success')
  } catch (err) {
    console.error('Error ending election:', err)
    showToast('Failed to end election', 'error')
  }
}

// Handle vote - open modal
const handleVote = (electionId: string) => {
  activeElectionMenu.value = null
  const election = allElections.value?.find((e: any) => e._id === electionId)
  selectedElectionForVote.value = { 
    id: electionId, 
    name: formatElectionDate(election?.date_from) + ' - ' + formatElectionDate(election?.date_to)
  }
  showVoteModal.value = true
}

// Handle view election details - fetch fresh data from API
const handleViewElectionDetails = async (election: any) => {
  activeElectionMenu.value = null
  const electionId = election._id
  
  // Fetch fresh election data from API
  try {
    const freshElection = await fetchElectionById(electionId)
    selectedElectionForDetail.value = freshElection
    
    // Fetch election results
    const results = await fetchVotesByElection(electionId)
    electionResults.value = results
    
    showElectionDetailModal.value = true
  } catch (err) {
    console.error('Error fetching election details:', err)
    // Fallback to local data
    selectedElectionForDetail.value = election as ElectionWithDetails
    showElectionDetailModal.value = true
  }
}

// Store election results
const electionResults = ref<any>(null)

// Close election detail modal
const closeElectionDetailModal = () => {
  showElectionDetailModal.value = false
  selectedElectionForDetail.value = null
}

// Toggle meeting menu
const toggleMeetingMenu = (meetingId: string) => {
  activeMeetingMenu.value = activeMeetingMenu.value === meetingId ? null : meetingId
}

// Handle view meeting details - fetch fresh data from API
const handleViewMeetingDetails = async (meeting: any) => {
  activeMeetingMenu.value = null
  const meetingId = meeting._id
  
  // Fetch fresh meeting data from API
  meetingDetailLoading.value = true
  try {
    const freshMeeting = await fetchMeetingById(meetingId)
    selectedMeetingForDetail.value = freshMeeting
    showMeetingDetailModal.value = true
  } catch (err) {
    console.error('Error fetching meeting details:', err)
    // Fallback to local data if API fails
    selectedMeetingForDetail.value = meeting
    showMeetingDetailModal.value = true
    showToast('Failed to load full meeting details', 'error')
  } finally {
    meetingDetailLoading.value = false
  }
}

// Handle meeting response (accept/decline)
const handleMeetingRespond = async (meetingId: string, status: 'accepted' | 'declined') => {
  meetingRespondingId.value = meetingId
  meetingRespondingAction.value = status === 'accepted' ? 'accept' : 'decline'
  try {
    await meetingResponseMutation.mutateAsync({ meetingId, status })
    showMeetingDetailModal.value = false
    selectedMeetingForDetail.value = null
    // Close menu after successful response
    activeMeetingMenu.value = null
    showToast(status === 'accepted' ? 'Meeting invitation accepted!' : 'Meeting invitation declined', 'success')
    // Invalidate meetings query to refresh the UI
    queryClient.invalidateQueries({ queryKey: ['meetings', 'group', groupId.value] })
  } catch (err) {
    console.error('Error responding to meeting:', err)
    showToast('Failed to respond to meeting', 'error')
    // Keep menu open on error so user can retry
  } finally {
    meetingRespondingId.value = null
    meetingRespondingAction.value = null
  }
}

// Close meeting detail modal
const closeMeetingDetailModal = () => {
  showMeetingDetailModal.value = false
  selectedMeetingForDetail.value = null
}

// Open Add Members Modal
const openAddMembersModal = () => {
  isAddMembersModalOpen.value = true
}

// Open Update Group Modal
const openUpdateGroupModal = () => {
  isUpdateGroupModalOpen.value = true
}

// Handle update group
const handleUpdateGroup = async (data: { groupId: string; name?: string; description?: string; avatar?: File }) => {
  isUpdatingGroup.value = true
  try {
    // If there's an avatar, upload it first
    if (data.avatar) {
      await uploadGroupAvatarMutation.mutateAsync({
        groupId: data.groupId,
        avatar: data.avatar
      })
    }
    
    // Then update the details (name and description)
    const detailsToUpdate: { name?: string; description?: string } = {}
    
    if (data.name) {
      detailsToUpdate.name = data.name
    }
    
    if (data.description !== undefined) {
      detailsToUpdate.description = data.description
    }
    
    // Only call update API if there are details to update
    if (Object.keys(detailsToUpdate).length > 0) {
      await updateGroupDetailsMutation.mutateAsync({
        groupId: data.groupId,
        details: detailsToUpdate
      })
    }
    
    // If avatar was updated, the avatar mutation will show success toast
    // If only details were updated, show success toast here
    if (!data.avatar && Object.keys(detailsToUpdate).length > 0) {
      showToast('Group updated successfully', 'success')
    }
    
    isUpdateGroupModalOpen.value = false
  } catch (err) {
    console.error('Error updating group:', err)
    // Error handling is done in the mutation callbacks
  } finally {
    isUpdatingGroup.value = false
  }
}

// Handle add members
const handleAddMembers = async (data: { groupId: string; userIds: string[] }) => {
  isAddingMembers.value = true
  try {
    await addMemberMutation.mutateAsync({
      groupId: data.groupId,
      users: data.userIds
    })
    isAddMembersModalOpen.value = false
    showToast('Member(s) added successfully', 'success')
    // Invalidate group details query to refresh the members list
    queryClient.invalidateQueries({ queryKey: ['group', groupId.value, 'details'] })
  } catch (err) {
    console.error('Error adding members:', err)
    showToast('Failed to add member(s)', 'error')
  } finally {
    isAddingMembers.value = false
  }
}

// Handle vote from election detail modal
const handleVoteFromDetail = (data: { positionId: string; candidates: any[] }) => {
  const election = selectedElectionForDetail.value
  if (election) {
    selectedElectionForVote.value = { 
      id: election._id, 
      name: formatElectionDate(election.date_from) + ' - ' + formatElectionDate(election.date_to)
    }
    // Set up vote modal with the position and candidates
    showElectionDetailModal.value = false
    // We need to set up the vote modal data - fetch positions and candidates for this election
    fetchVoteDataForPosition(election._id, data.positionId, data.candidates)
  }
}

// Fetch vote data and open vote modal
const fetchVoteDataForPosition = async (electionId: string, positionId: string, candidates: any[]) => {
  voteLoading.value = true
  try {
    // Fetch all positions for the election
    const positionsResult = await fetchElectionPositions(electionId)
    votePositionsList.value = positionsResult
    
    // Use provided candidates or fetch them
    if (candidates && candidates.length > 0) {
      voteCandidatesList.value = candidates
    } else {
      const candidatesResult = await fetchElectionCandidates(electionId)
      voteCandidatesList.value = candidatesResult
    }
    
    showVoteModal.value = true
  } catch (err) {
    console.error('Error fetching vote data:', err)
  } finally {
    voteLoading.value = false
  }
}

// Handle delete election from election detail modal
const handleDeleteElectionFromDetail = (election: ElectionWithDetails) => {
  closeElectionDetailModal()
  selectedElectionForDelete.value = { 
    id: election._id, 
    name: formatElectionDate(election.date_from) + ' - ' + formatElectionDate(election.date_to)
  }
  showDeleteElectionModal.value = true
}

// Handle vote submit
const handleVoteSubmit = async (data: { electionId: string; votes: { positionId: string; candidateId: string }[] }) => {
  try {
    if (data.votes.length === 1) {
      // Single vote - use the single vote API
      await castVoteMutation.mutateAsync({
        electionId: data.electionId,
        candidateId: data.votes[0].candidateId,
        positionId: data.votes[0].positionId
      })
    } else {
      // Multiple votes - use the bulk vote API
      const bulkVoteData: BulkVoteRequest = {
        electionId: data.electionId,
        votes: data.votes
      }
      await castBulkVoteMutation.mutateAsync(bulkVoteData)
    }
    showVoteModal.value = false
    selectedElectionForVote.value = null
    showToast('Vote cast successfully!', 'success')
  } catch (err) {
    console.error('Error casting vote:', err)
    showToast('Failed to cast vote', 'error')
  }
}

// Close menus when clicking outside
const closeMenus = () => {
  activeElectionMenu.value = null
  activeMeetingMenu.value = null
}

// State for storing fetched nomination data (overrides hook data)
const nominationPositionsList = ref<Position[]>([])
const nominationGroupMembersList = ref<GroupMemberWithUser[]>([])
const nominationCandidatesList = ref<CandidateWithDetails[]>([])
const nominationLoading = ref(false)

// State for vote modal
const votePositionsList = ref<Position[]>([])
const voteCandidatesList = ref<CandidateWithDetails[]>([])
const voteLoading = ref(false)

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

// Watch for vote modal open state to trigger API calls
watch(showVoteModal, async (isOpen) => {
  if (isOpen && selectedElectionForVote.value) {
    voteLoading.value = true
    try {
      // Fetch positions directly
      const positionsResult = await fetchElectionPositions(selectedElectionForVote.value.id)
      votePositionsList.value = positionsResult
      
      // Fetch existing candidates
      const candidatesResult = await fetchElectionCandidates(selectedElectionForVote.value.id)
      voteCandidatesList.value = candidatesResult
    } catch (err) {
      console.error('Error fetching vote data:', err)
    } finally {
      voteLoading.value = false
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
  transform: translateX(100px);
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideOutRight {
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(100px);
  }
}
</style>

