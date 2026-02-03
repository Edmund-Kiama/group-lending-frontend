<template>
  <div 
    class="bg-surface rounded-xl border transition-all duration-300 hover:shadow-lg group relative"
    :class="[
      election.isEnded 
        ? 'border-secondary/20 opacity-75' 
        : 'border-secondary/30 hover:border-accent/50',
      isSelected ? 'ring-2 ring-accent border-accent' : ''
    ]"
  >
   <div>
     <!-- Header with Group Info -->
     <div class="p-4 border-b border-secondary/20 flex items-start justify-between">
      <div class="flex items-start gap-3">
        <!-- Selection Checkbox -->
        <div 
          v-if="showSelection"
          class="absolute top-4 left-3 z-10 shrink-0"
          @click.stop
        >
          <label class="flex items-center cursor-pointer select-none">
            <input 
              type="checkbox" 
              :checked="isSelected"
              @change="toggleSelect"
              class="w-5 h-5 rounded border-secondary/30 text-accent focus:ring-accent cursor-pointer bg-background"
            />
          </label>
        </div>
        <!-- Group Avatar -->
        <Avatar
          v-if="groupAvatarField"
          :avatar="groupAvatarField"
          :alt="groupName"
          size="lg"
          class="rounded-xl ring-2 ring-background"
        ></Avatar>
        <img
          v-else
          :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(groupName)}&background=random`"
          :alt="groupName"
          class="w-12 h-12 rounded-xl ring-2 ring-background"
        />
        <div>
          <h3 class="font-semibold text-primary group-hover:text-accent transition-colors cursor-pointer" @click="$emit('click', election)">
            {{ groupName }}
          </h3>
          <p class="text-sm text-secondary">
            Created by {{ creatorName }}
          </p>
        </div>
      </div>

      <!-- Status Badge -->
      <span
        class="px-2.5 py-1 text-xs font-medium rounded-full flex items-center gap-1"
        :class="statusBadgeClass"
      >
        <i :class="statusIcon"></i>
        {{ statusLabel }}
      </span>
    </div>

    <!-- Election Details -->
    <div class="p-4 space-y-3" @click="$emit('click', election)">
      <!-- Date Range -->
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
          <i class="pi pi-calendar text-accent"></i>
        </div>
        <div>
          <p class="text-sm text-secondary">Election Period</p>
          <p class="text-sm text-primary mt-0.5">
            {{ formattedDateFrom }} - {{ formattedDateTo }}
          </p>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-3 gap-3">
        <div class="p-3 bg-background rounded-lg border border-secondary/20">
          <div class="flex items-center gap-2">
            <i class="pi pi-users text-sm text-accent"></i>
            <span class="text-sm text-secondary">Candidates</span>
          </div>
          <p class="text-xl font-bold text-primary mt-1">{{ election.totalCandidates || 0 }}</p>
        </div>
        <div class="p-3 bg-background rounded-lg border border-secondary/20">
          <div class="flex items-center gap-2">
            <i class="pi pi-check-circle text-sm text-green-500"></i>
            <span class="text-sm text-secondary">Votes</span>
          </div>
          <p class="text-xl font-bold text-primary mt-1">{{ election.totalVotes || 0 }}</p>
        </div>
        <div class="p-3 bg-background rounded-lg border border-secondary/20">
          <div class="flex items-center gap-2">
            <i class="pi pi-tag text-sm text-blue-500"></i>
            <span class="text-sm text-secondary">Positions</span>
          </div>
          <p class="text-xl font-bold text-primary mt-1">{{ election.positionCount || 0 }}</p>
        </div>
      </div>

      <!-- Time Remaining -->
      <div v-if="!election.isEnded" class="flex items-center gap-2 pt-2">
        <i class="pi pi-clock text-sm" :class="timeRemainingClass"></i>
        <span class="text-sm" :class="timeRemainingClass">{{ timeRemaining }}</span>
      </div>
    </div>

    <!-- Footer Actions -->
    <div class="px-4 py-3 border-t border-secondary/20 flex items-center justify-between">
      <!-- Election Type -->
      <div class="flex items-center gap-1 text-sm text-secondary">
        <i class="pi pi-tag"></i>
        <span>{{ election.isCreator ? 'Created by you' : 'Group election' }}</span>
      </div>

      <!-- Action Buttons Dropdown -->
      <div class="relative" v-if="hasActions">
        <button
          @click.stop="toggleActionsMenu"
          class="px-3 py-1.5  text-secondary hover:text-accent rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
        >
          <i class="pi pi-ellipsis-v"></i>
        
        </button>

        <!-- Dropdown Menu -->
        <Transition name="dropdown">
          <div 
            v-if="showActionsMenu"
            class="absolute right-7 top-0 mb-2 w-48 bg-background rounded-xl shadow-lg border border-secondary/20 py-2 z-10"
          >
           <!-- View Details (always visible) -->
           <button
              @click.stop="handleAction('view-details')"
              class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-accent/10 flex items-center gap-2 transition-colors"
            >
              <i class="pi pi-eye text-accent"></i>
              View Details
            </button>
            <!-- Cast Vote -->
            <button
              v-if="canCastVote"
              @click.stop="handleAction('cast-vote')"
              class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-accent/10 flex items-center gap-2 transition-colors"
            >
              <i class="pi pi-check-square text-green-600"></i>
              Cast Vote
            </button>

               <!-- Nominate Candidate -->
             <button
              v-if="canNominate"
              @click.stop="handleAction('nominate')"
              class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-accent/10 flex items-center gap-2 transition-colors"
            >
              <i class="pi pi-user-plus text-purple-600"></i>
              Nominate
            </button>

            <!-- Add Position -->
            <button
              v-if="canAddPosition"
              @click.stop="handleAction('add-position')"
              class="w-full px-4 py-2 text-left text-sm text-primary hover:bg-accent/10 flex items-center gap-2 transition-colors"
            >
              <i class="pi pi-plus text-blue-600"></i>
              Add Position
            </button>

         

            <!-- End Election -->
            <button
              v-if="canEndElection"
              @click.stop="handleAction('end-election')"
              class="w-full px-4 py-2 text-left text-sm text-orange-600 hover:bg-orange-50 flex items-center gap-2 transition-colors"
            >
              <i class="pi pi-stop-circle"></i>
              End Election
            </button>

            <!-- Delete Election -->
            <button
              v-if="canEndElection"
              @click.stop="handleAction('delete-election')"
              class="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
            >
              <i class="pi pi-trash"></i>
              Delete Election
            </button>

           
          </div>
        </Transition>
      </div>
    </div>

    <!-- Active/Upcoming Indicator -->
    <div 
      v-if="election.isActive"
      class="absolute top-4 right-4 w-3 h-3 rounded-full bg-green-500 animate-pulse"
      title="Election is active"
    ></div>
   </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { ElectionWithDetails } from '../../../../lib/typings/index.typings'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  election: ElectionWithDetails
  isSelected?: boolean
  showSelection?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isSelected: false,
  showSelection: false
})

const emit = defineEmits<{
  (e: 'click', election: ElectionWithDetails): void
  (e: 'action', action: string, election: ElectionWithDetails): void
  (e: 'toggle-select', electionId: string): void
}>()

// State for actions dropdown
const showActionsMenu = ref(false)
let clickOutsideHandler: ((event: MouseEvent) => void) | null = null

// Computed properties for action visibility
const isActive = computed(() => props.election.status === 'active')
const isUpcoming = computed(() => props.election.status === 'upcoming')
const isEnded = computed(() => props.election.status === 'ended')

const hasActions = computed(() => {
  return props.election.isCreator || isActive.value
})

const canCastVote = computed(() => {
  // Can cast vote if election is active
  // Note: Full positions check happens when opening the modal
  return isActive.value
})

const canAddPosition = computed(() => {
  // Can add position if user is creator and election is not ended
  return props.election.isCreator && !isEnded.value
})

const canNominate = computed(() => {
  // Can nominate if election is active
  return isActive.value
})

const canEndElection = computed(() => {
  // Can end election if user is creator and election is not already ended
  return props.election.isCreator && !isEnded.value
})

// Selection toggle handler
const toggleSelect = () => {
  emit('toggle-select', props.election._id)
}

// Methods
const toggleActionsMenu = () => {
  showActionsMenu.value = !showActionsMenu.value
  
  if (showActionsMenu.value) {
    // Add click outside listener
    clickOutsideHandler = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('.relative')) {
        showActionsMenu.value = false
      }
    }
    document.addEventListener('click', clickOutsideHandler)
  } else {
    removeClickOutsideListener()
  }
}

const handleAction = (action: string) => {
  showActionsMenu.value = false
  removeClickOutsideListener()
  emit('action', action, props.election)
}

const removeClickOutsideListener = () => {
  if (clickOutsideHandler) {
    document.removeEventListener('click', clickOutsideHandler)
    clickOutsideHandler = null
  }
}

// Clean up on unmount
onUnmounted(() => {
  removeClickOutsideListener()
})

// Computed properties
const groupName = computed(() => {
  const group = props.election.group
  return (group as any)?.name || 'Unknown Group'
})

const groupAvatarField = computed(() => {
  const group = props.election.group
  return (group as any)?.avatar || null
})

const groupAvatar = computed(() => {
  const group = props.election.group
  return (group as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(groupName.value)}&background=random`
})

const creatorName = computed(() => {
  const creator = props.election.created_by
  return (creator as any)?.name || 'Unknown'
})

const statusLabel = computed(() => {
  if (isActive.value) return 'Active'
  if (isUpcoming.value) return 'Upcoming'
  if (isEnded.value) return 'Ended'
  return 'Unknown'
})

const statusIcon = computed(() => {
  if (isActive.value) return 'pi pi-check-circle'
  if (isUpcoming.value) return 'pi pi-clock'
  if (isEnded.value) return 'pi pi-lock'
  return 'pi pi-question'
})

const statusBadgeClass = computed(() => {
  if (isActive.value) {
    return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  }
  if (isUpcoming.value) {
    return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  }
  return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
})

const formattedDateFrom = computed(() => {
  const date = new Date(props.election.date_from)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
})

const formattedDateTo = computed(() => {
  const date = new Date(props.election.date_to)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
})

const timeRemaining = computed(() => {
  const now = new Date()
  const endDate = new Date(props.election.date_to)
  const diffMs = endDate.getTime() - now.getTime()
  
  if (diffMs < 0) return 'Election ended'
  
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffMins = Math.floor(diffMs / (1000 * 60))
  
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} remaining`
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} remaining`
  if (diffMins > 0) return `${diffMins} minute${diffMins > 1 ? 's' : ''} remaining`
  return 'Ending soon'
})

const timeRemainingClass = computed(() => {
  if (isEnded.value) return 'text-secondary'
  if (isUpcoming.value) return 'text-blue-600 dark:text-blue-400'
  return 'text-green-600 dark:text-green-400'
})
</script>

<style scoped>
/* Dropdown transition */
.dropdown-enter-active {
  animation: dropdownIn 0.2s ease-out;
}

.dropdown-leave-active {
  animation: dropdownOut 0.15s ease-in;
}

@keyframes dropdownIn {
  from {
    opacity: 0;
    transform: translateY(-10px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes dropdownOut {
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-10px) scale(0.95);
  }
}
</style>

