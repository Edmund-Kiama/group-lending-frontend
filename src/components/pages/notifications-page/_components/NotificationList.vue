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
      <NotificationItem
        v-for="notification in notifications"
        :key="notification._id"
        :notification="notification"
        @click="emit('itemClick', notification)"
        @toggleRead="emit('toggleRead', $event)"
        @delete="emit('delete', $event)"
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
import type { Notification } from '../../../../lib/typings/index.typings'
import NotificationItem from './NotificationItem.vue'
import NotificationLoadMore from './NotificationLoadMore.vue'

interface Props {
  loading: boolean
  notifications: Notification[]
  hasMore: boolean
  searchQuery?: string
  loadMoreLoading?: boolean
}

withDefaults(defineProps<Props>(), {
  searchQuery: '',
  loadMoreLoading: false
})

const emit = defineEmits<{
  (e: 'itemClick', notification: Notification): void
  (e: 'toggleRead', notification: Notification): void
  (e: 'delete', id: string): void
  (e: 'loadMore'): void
}>()
</script>

