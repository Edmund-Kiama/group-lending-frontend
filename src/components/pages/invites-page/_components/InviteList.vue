<template>
  <div class="space-y-4">
    <!-- List View -->
    <div v-if="view === 'list'" class="space-y-3">
      <InviteCard
        v-for="invite in invites"
        :key="invite._id"
        :invite="invite"
        :show-action-button="true"
        action-label="View"
        action-icon="pi pi-eye"
        @click="$emit('item-click', invite)"
        @action="$emit('item-click', invite)"
      />
    </div>

    <!-- Grid View -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <InviteCard
        v-for="invite in invites"
        :key="invite._id"
        :invite="invite"
        :show-action-button="true"
        action-label="View"
        action-icon="pi pi-eye"
        @click="$emit('item-click', invite)"
        @action="$emit('item-click', invite)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { InviteWithDetails } from '../../../../lib/typings/index.typings'
import InviteCard from './InviteCard.vue'

interface Props {
  invites: InviteWithDetails[]
  view?: 'list' | 'grid'
}

withDefaults(defineProps<Props>(), {
  view: 'list'
})

defineEmits<{
  (e: 'item-click', invite: InviteWithDetails): void
}>()
</script>

