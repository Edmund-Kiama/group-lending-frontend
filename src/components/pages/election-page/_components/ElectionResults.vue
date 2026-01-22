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
    <div v-if="results.votes_by_position.length > 0">
      <h3 class="text-lg font-semibold text-primary mb-4">Votes by Position</h3>
      <div class="space-y-3">
        <div 
          v-for="item in results.votes_by_position" 
          :key="item.position._id"
          class="p-4 bg-surface rounded-xl border border-secondary/20"
        >
          <div class="flex items-center justify-between mb-2">
            <span class="font-medium text-primary">{{ item.position.position }}</span>
            <span class="text-sm text-secondary">{{ item.total_votes }} votes</span>
          </div>
          <div class="h-2 bg-background rounded-full overflow-hidden">
            <div 
              class="h-full bg-accent rounded-full transition-all duration-500"
              :style="{ width: getPercentage(item.total_votes) + '%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Votes by Candidate -->
    <div v-if="results.votes_by_candidate.length > 0">
      <h3 class="text-lg font-semibold text-primary mb-4">Candidate Results</h3>
      <div class="space-y-3">
        <div 
          v-for="(item, index) in results.votes_by_candidate" 
          :key="item.candidate._id"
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
                <span class="font-medium text-primary">{{ item.candidate.name }}</span>
                <span v-if="index === 0 && item.total_votes > 0" class="px-2 py-0.5 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-xs">
                  <i class="pi pi-trophy mr-1"></i>Leading
                </span>
              </div>
              <p class="text-sm text-secondary">
                Running for <span class="font-medium">{{ item.position.position }}</span>
              </p>
              <p class="text-xs text-secondary mt-1">
                Nominated by {{ item.candidate.nominated_by.name }}
              </p>
            </div>

            <!-- Vote Count -->
            <div class="text-right">
              <p class="text-xl font-bold text-primary">{{ item.total_votes }}</p>
              <p class="text-sm text-secondary">votes</p>
            </div>

            <!-- Progress Bar -->
            <div class="w-24 hidden md:block">
              <div class="h-2 bg-background rounded-full overflow-hidden">
                <div 
                  class="h-full bg-accent rounded-full transition-all duration-500"
                  :style="{ width: getPercentage(item.total_votes) + '%' }"
                ></div>
              </div>
              <p class="text-xs text-secondary text-center mt-1">{{ getPercentage(item.total_votes) }}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- No Results -->
    <div v-else class="text-center py-8 text-secondary">
      <i class="pi pi-chart-bar text-4xl mb-2"></i>
      <p>No voting results available yet</p>
      <p class="text-sm mt-1">Results will appear once votes are cast</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ElectionWithDetails } from '../../../../lib/typings/index.typings'
import type { ElectionResultsResponse } from '../../../../lib/typings/index.typings'

interface Props {
  election: ElectionWithDetails
  results: ElectionResultsResponse['data'] | null
}

const props = defineProps<Props>()

// Computed
const maxVotes = computed(() => {
  if (!props.results?.votes_by_candidate.length) return 0
  return Math.max(...props.results.votes_by_candidate.map(item => item.total_votes))
})

const totalVotes = computed(() => {
  if (!props.results?.votes_by_candidate) return 0
  return props.results.votes_by_candidate.reduce((sum, item) => sum + item.total_votes, 0)
})

const stats = computed(() => [
  {
    label: 'Total Votes',
    value: totalVotes.value,
    colorClass: 'text-primary'
  },
  {
    label: 'Positions',
    value: props.results?.votes_by_position.length || 0,
    colorClass: 'text-accent'
  },
  {
    label: 'Candidates',
    value: props.results?.votes_by_candidate.length || 0,
    colorClass: 'text-blue-500'
  },
  {
    label: 'Winner',
    value: getWinnerName(),
    colorClass: 'text-green-500'
  }
])

// Methods
const getPercentage = (votes: number): string => {
  if (totalVotes.value === 0 || votes === 0) return '0'
  return Math.round((votes / totalVotes.value) * 100).toString()
}

const getWinnerName = (): string => {
  if (!props.results?.votes_by_candidate.length) return '-'
  const winner = props.results.votes_by_candidate[0]
  return winner.total_votes > 0 ? winner.candidate.name : '-'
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

