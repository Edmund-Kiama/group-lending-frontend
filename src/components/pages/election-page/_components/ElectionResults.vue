<template>
  <div class="space-y-6">
    <!-- Summary Stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div v-for="stat in stats" :key="stat.label" class="p-4 bg-surface rounded-xl border border-secondary/20 text-center">
        <p class="text-2xl font-bold" :class="stat.colorClass">{{ stat.value }}</p>
        <p class="text-sm text-secondary mt-1">{{ stat.label }}</p>
      </div>
    </div>

    <!-- Votes by Position -->
    <div v-if="positions.length > 0">
      <h3 class="text-lg font-semibold text-primary mb-4">Votes by Position</h3>
      <div class="space-y-3">
        <div 
          v-for="position in positions" 
          :key="position._id"
          class="p-4 bg-surface rounded-xl border border-secondary/20"
        >
          <div class="flex items-center justify-between mb-2">
            <span class="font-medium text-primary">{{ position.position }}</span>
            <span class="text-sm text-secondary">{{ getPositionVotes(position) }} votes</span>
          </div>
          <div class="h-2 bg-background rounded-full overflow-hidden">
            <div 
              class="h-full bg-accent rounded-full transition-all duration-500"
              :style="{ width: getPositionPercentage(position) + '%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Votes by Candidate -->
    <div v-if="candidatesWithVotes.length > 0">
      <h3 class="text-lg font-semibold text-primary mb-4">Candidate Results</h3>
      <div class="space-y-3">
        <div 
          v-for="(candidate, index) in candidatesWithVotes" 
          :key="candidate._id"
          class="p-4 bg-surface rounded-xl border border-secondary/20"
        >
          <div class="flex items-center gap-4">
            <!-- Rank Badge -->
            <div 
              class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              :class="getRankBadgeClass(index)"
            >
              {{ index + 1 }}
            </div>
            
            <!-- Candidate Info -->
            <div class="flex-1">
              <div class="flex items-center gap-2">
                <span class="font-medium text-primary">{{ getCandidateName(candidate) }}</span>
                <span v-if="index === 0 && candidate.totalVotes > 0" class="px-2 py-0.5 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-xs">
                  <i class="pi pi-trophy mr-1"></i>Leading
                </span>
              </div>
              <p class="text-sm text-secondary">
                Running for <span class="font-medium">{{ getPositionName(candidate) }}</span>
              </p>
              <p v-if="getNominatorName(candidate)" class="text-xs text-secondary mt-1">
                Nominated by {{ getNominatorName(candidate) }}
              </p>
            </div>

            <!-- Vote Count -->
            <div class="text-right">
              <p class="text-xl font-bold text-primary">{{ candidate.totalVotes || 0 }}</p>
              <p class="text-sm text-secondary">votes</p>
            </div>

            <!-- Progress Bar -->
            <div class="w-24 hidden md:block">
              <div class="h-2 bg-background rounded-full overflow-hidden">
                <div 
                  class="h-full bg-accent rounded-full transition-all duration-500"
                  :style="{ width: getCandidatePercentage(candidate) + '%' }"
                ></div>
              </div>
              <p class="text-xs text-secondary text-center mt-1">{{ getCandidatePercentage(candidate) }}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- No Results -->
    <div v-if="positions.length === 0 || candidatesWithVotes.length === 0" class="text-center py-8 text-secondary">
      <i class="pi pi-chart-bar text-4xl mb-2"></i>
      <p>No voting results available yet</p>
      <p class="text-sm mt-1">Results will appear once votes are cast</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ElectionWithDetails, PositionWithDetails, CandidateWithDetails } from '../../../../lib/typings/index.typings'

interface Props {
  election: ElectionWithDetails
  results?: ElectionResultsResponse['data'] | null
}

// Fallback for when results prop is passed (backward compatibility)
interface ElectionResultsResponse {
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
}

const props = defineProps<Props>()

// Computed - Get positions from election
const positions = computed(() => {
  if (props.election?.positions) {
    return props.election.positions
  }
  return []
})

// Computed - Get all candidates with votes from election data
const candidatesWithVotes = computed(() => {
  const allCandidates: Array<CandidateWithDetails & { positionName?: string }> = []
  
  if (props.election?.positions) {
    props.election.positions.forEach(position => {
      if (position.candidates) {
        position.candidates.forEach(candidate => {
          allCandidates.push({
            ...candidate,
            positionName: position.position
          })
        })
      }
    })
  }
  
  // Sort by votes descending
  return allCandidates.sort((a, b) => (b.totalVotes || 0) - (a.totalVotes || 0))
})

// Computed - Total votes from election
const totalVotes = computed(() => {
  if (props.election?.totalVotes) {
    return props.election.totalVotes
  }
  return candidatesWithVotes.value.reduce((sum, c) => sum + (c.totalVotes || 0), 0)
})

// Computed - Stats
const stats = computed(() => [
  {
    label: 'Total Votes',
    value: totalVotes.value,
    colorClass: 'text-primary'
  },
  {
    label: 'Positions',
    value: positions.value.length,
    colorClass: 'text-accent'
  },
  {
    label: 'Candidates',
    value: candidatesWithVotes.value.length,
    colorClass: 'text-blue-500'
  },

])

// Methods - Helper functions
const getPositionVotes = (position: PositionWithDetails): number => {
  if (position.candidates) {
    return position.candidates.reduce((sum, c) => sum + (c.totalVotes || 0), 0)
  }
  return 0
}

const getPositionPercentage = (position: PositionWithDetails): string => {
  const votes = getPositionVotes(position)
  if (totalVotes.value === 0 || votes === 0) return '0'
  return Math.round((votes / totalVotes.value) * 100).toString()
}

const getCandidatePercentage = (candidate: any): string => {
  const votes = candidate.totalVotes || 0
  if (totalVotes.value === 0 || votes === 0) return '0'
  return Math.round((votes / totalVotes.value) * 100).toString()
}

const getCandidateName = (candidate: any): string => {
  // Support both userDetails object and direct name property
  if (candidate.userDetails?.name) {
    return candidate.userDetails.name
  }
  return candidate.name || 'Unknown'
}

const getPositionName = (candidate: any): string => {
  return candidate.positionName || 'Unknown'
}

const getNominatorName = (candidate: any): string => {
  // Support both nominatedByDetails object and direct name property
  if (candidate.nominatedByDetails?.name) {
    return candidate.nominatedByDetails.name
  }
  return candidate.nominatedBy?.name || ''
}

const getWinnerName = (): string => {
  if (candidatesWithVotes.value.length === 0) return '-'
  const winner = candidatesWithVotes.value[0]
  return winner && (winner.totalVotes || 0) > 0 ? getCandidateName(winner) : '-'
}

const getRankBadgeClass = (index: number): string => {
  switch (index) {
    case 0: return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
    case 1: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
    case 2: return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
    default: return 'bg-background text-secondary'
  }
}
</script>

