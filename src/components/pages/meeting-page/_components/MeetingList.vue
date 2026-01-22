<template>
  <div class="space-y-4">
    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center py-16">
      <div class="flex flex-col items-center gap-4">
        <i class="pi pi-spin pi-spinner text-4xl text-accent"></i>
        <p class="text-secondary">Loading meetings...</p>
      </div>
    </div>

    <!-- Grid View -->
    <template v-if="filteredMeetings.length > 0">
      <div v-if="view === 'grid'" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <MeetingCard
          v-for="meeting in filteredMeetings"
          :key="meeting._id"
          :meeting="meeting"
          :show-action-button="showActionButton"
          :action-label="actionLabel"
          :action-icon="actionIcon"
          @click="$emit('meeting-click', meeting)"
          @action="$emit('meeting-action', meeting)"
        />
      </div>

      <!-- List View -->
      <div v-else class="space-y-3">
        <MeetingCard
          v-for="meeting in filteredMeetings"
          :key="meeting._id"
          :meeting="meeting"
          :show-action-button="showActionButton"
          :action-label="actionLabel"
          :action-icon="actionIcon"
          @click="$emit('meeting-click', meeting)"
          @action="$emit('meeting-action', meeting)"
        />
      </div>
    </template>

    <!-- Empty State -->
    <div v-else class="bg-surface rounded-xl p-12 shadow-sm border border-secondary/20 text-center">
      <div class="w-20 h-20 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
        <i :class="emptyStateIcon" class="text-4xl text-secondary"></i>
      </div>
      <h3 class="text-xl font-semibold text-primary mb-2">{{ emptyStateTitle }}</h3>
      <p class="text-secondary max-w-md mx-auto">{{ emptyStateDescription }}</p>
      <button
        v-if="emptyStateAction"
        @click="handleEmptyStateAction"
        class="mt-6 px-6 py-3 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 flex items-center gap-2 mx-auto"
      >
        <i :class="emptyStateAction.icon"></i>
        {{ emptyStateAction.label }}
      </button>
    </div>

    <!-- Pagination / Load More -->
    <div v-if="hasMore && !loading" class="mt-8 text-center">
      <button
        @click="$emit('load-more')"
        class="px-8 py-3 bg-surface border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent hover:text-accent transition-all duration-200"
        :disabled="loadingMore"
      >
        <i v-if="loadingMore" class="pi pi-spin pi-spinner mr-2"></i>
        <span v-else>Load More</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MeetingWithDetails } from '../../../../lib/typings/index.typings'
import MeetingCard from './MeetingCard.vue'

interface Props {
  meetings: MeetingWithDetails[]
  loading?: boolean
  loadingMore?: boolean
  view?: 'list' | 'grid'
  hasMore?: boolean
  showActionButton?: boolean
  actionLabel?: string
  actionIcon?: string
  emptyStateTitle?: string
  emptyStateDescription?: string
  emptyStateIcon?: string
  emptyStateAction?: { label: string; icon: string; event: string }
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  loadingMore: false,
  view: 'grid',
  hasMore: false,
  showActionButton: true,
  actionLabel: 'View Details',
  actionIcon: 'pi pi-eye',
  emptyStateTitle: 'No meetings found',
  emptyStateDescription: 'There are no meetings matching your criteria. Try adjusting your filters or create a new meeting.',
  emptyStateIcon: 'pi pi-calendar'
})

const emit = defineEmits<{
  (e: 'meeting-click', meeting: MeetingWithDetails): void
  (e: 'meeting-action', meeting: MeetingWithDetails): void
  (e: 'load-more'): void
  (e: 'create-meeting'): void
}>()

const filteredMeetings = computed(() => props.meetings)

const handleEmptyStateAction = () => {
  if (props.emptyStateAction?.event === 'create-meeting') {
    emit('create-meeting')
  }
}
</script>

