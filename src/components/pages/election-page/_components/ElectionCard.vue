<template>
  <div 
    class="bg-surface rounded-xl border transition-all duration-300 cursor-pointer hover:shadow-lg group relative"
    :class="[
      election.isEnded 
        ? 'border-secondary/20 opacity-75 hover:opacity-100' 
        : 'border-secondary/30 hover:border-accent/50',
      isSelected ? 'ring-2 ring-accent border-accent' : ''
    ]"
    @click="$emit('click', election)"
  >
    <!-- Header with Group Info -->
    <div class="p-4 border-b border-secondary/20 flex items-start justify-between">
      <div class="flex items-center gap-3">
        <!-- Group Avatar -->
        <img 
          :src="groupAvatar" 
          :alt="groupName"
          class="w-12 h-12 rounded-xl object-cover ring-2 ring-background"
        />
        <div>
          <h3 class="font-semibold text-primary group-hover:text-accent transition-colors">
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
    <div class="p-4 space-y-3">
      <!-- Date Range -->
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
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
      <div class="grid grid-cols-2 gap-3">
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

      <!-- Action Button -->
      <button
        v-if="showActionButton"
        @click.stop="$emit('action', election)"
        class="px-3 py-1.5 bg-accent/10 text-accent hover:bg-accent/20 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
      >
        <i :class="actionIcon"></i>
        {{ actionLabel }}
      </button>
    </div>

    <!-- Active/Upcoming Indicator -->
    <div 
      v-if="election.isActive"
      class="absolute top-4 right-4 w-3 h-3 rounded-full bg-green-500 animate-pulse"
      title="Election is active"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ElectionWithDetails } from '../../../../lib/typings/index.typings'

interface Props {
  election: ElectionWithDetails
  isSelected?: boolean
  showActionButton?: boolean
  actionLabel?: string
  actionIcon?: string
}

const props = withDefaults(defineProps<Props>(), {
  isSelected: false,
  showActionButton: true,
  actionLabel: 'View Details',
  actionIcon: 'pi pi-eye'
})

defineEmits<{
  (e: 'click', election: ElectionWithDetails): void
  (e: 'action', election: ElectionWithDetails): void
}>()

// Computed properties
const groupName = computed(() => {
  const group = props.election.groupDetails
  return (group as any)?.name || 'Unknown Group'
})

const groupAvatar = computed(() => {
  const group = props.election.groupDetails
  return (group as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(groupName.value)}&background=random`
})

const creatorName = computed(() => {
  const creator = props.election.creatorDetails
  return (creator as any)?.name || 'Unknown'
})

const statusLabel = computed(() => {
  if (props.election.isActive) return 'Active'
  if (props.election.isUpcoming) return 'Upcoming'
  if (props.election.isEnded) return 'Ended'
  return 'Unknown'
})

const statusIcon = computed(() => {
  if (props.election.isActive) return 'pi pi-check-circle'
  if (props.election.isUpcoming) return 'pi pi-clock'
  if (props.election.isEnded) return 'pi pi-lock'
  return 'pi pi-question'
})

const statusBadgeClass = computed(() => {
  if (props.election.isActive) {
    return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  }
  if (props.election.isUpcoming) {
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
  if (props.election.isEnded) return 'text-secondary'
  if (props.election.isUpcoming) return 'text-blue-600 dark:text-blue-400'
  return 'text-green-600 dark:text-green-400'
})
</script>

