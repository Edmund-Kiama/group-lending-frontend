<template>
  <div class="space-y-3">
    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center py-12">
      <i class="pi pi-spin pi-spinner text-3xl text-accent"></i>
    </div>

    <!-- Empty State -->
    <div v-else-if="notifications.length === 0" class="bg-surface rounded-xl p-12 shadow-sm border border-secondary/20 text-center">
      <div class="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
        <i class="pi pi-bell text-3xl text-secondary"></i>
      </div>
      <h3 class="text-lg font-medium text-primary mb-2">No notifications</h3>
      <p class="text-secondary">{{ searchQuery ? 'Try adjusting your search' : 'You\'re all caught up!' }}</p>
    </div>

    <!-- Notification Items -->
    <template v-else>
      <!-- Select All Checkbox -->
      <div class="flex items-center gap-3 mb-2">
        <label class="flex items-center gap-2 cursor-pointer select-none">
          <input 
            type="checkbox" 
            :checked="allVisibleSelected"
            :indeterminate="someSelected"
            @change="emit('toggleSelectAll')"
            class="w-5 h-5 rounded border-secondary/30 text-accent focus:ring-accent"
          />
          <span class="text-sm text-secondary">
            {{ allVisibleSelected ? 'Deselect All' : 'Select All' }}
          </span>
        </label>
      </div>

      <NotificationItem
        v-for="notification in notifications"
        :key="notification._id"
        :notification="notification"
        :is-selected="selectedIds.has(notification._id)"
        @click="emit('itemClick', notification)"
        @toggleRead="emit('toggleRead', $event)"
        @delete="emit('delete', $event)"
        @toggleSelect="emit('toggleSelect', $event)"
      />
    </template>

    <!-- Load More -->
    <NotificationLoadMore
      v-if="hasMore && !loading"
      :loading="loadMoreLoading"
      @click="emit('loadMore')"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Notification } from '../../../../lib/typings/index.typings'
import NotificationItem from './NotificationItem.vue'
import NotificationLoadMore from './NotificationLoadMore.vue'

interface Props {
  loading: boolean
  notifications: Notification[]
  hasMore: boolean
  searchQuery?: string
  loadMoreLoading?: boolean
  selectedIds: Set<string>
}

const props = withDefaults(defineProps<Props>(), {
  searchQuery: '',
  loadMoreLoading: false
})

const emit = defineEmits<{
  (e: 'itemClick', notification: Notification): void
  (e: 'toggleRead', notification: Notification): void
  (e: 'delete', id: string): void
  (e: 'loadMore'): void
  (e: 'toggleSelect', id: string): void
  (e: 'toggleSelectAll'): void
}>()

// Computed properties for checkbox state
const allVisibleSelected = computed(() => {
  return props.notifications.length > 0 && 
    props.notifications.every(n => props.selectedIds.has(n._id))
})

const someSelected = computed(() => {
  return props.notifications.some(n => props.selectedIds.has(n._id)) && 
    !allVisibleSelected.value
})
</script>

