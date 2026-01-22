<template>
  <div class="space-y-4">
    <!-- List View -->
    <div v-if="view === 'list'" class="space-y-3">
      <ElectionCard
        v-for="election in elections"
        :key="election._id"
        :election="election"
        :show-action-button="true"
        action-label="View"
        action-icon="pi pi-eye"
        @click="$emit('item-click', election)"
        @action="$emit('item-click', election)"
      />
    </div>

    <!-- Grid View -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <ElectionCard
        v-for="election in elections"
        :key="election._id"
        :election="election"
        :show-action-button="true"
        action-label="View"
        action-icon="pi pi-eye"
        @click="$emit('item-click', election)"
        @action="$emit('item-click', election)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ElectionWithDetails } from '../../../../lib/typings/index.typings'
import ElectionCard from './ElectionCard.vue'

interface Props {
  elections: ElectionWithDetails[]
  view?: 'list' | 'grid'
}

withDefaults(defineProps<Props>(), {
  view: 'list'
})

defineEmits<{
  (e: 'item-click', election: ElectionWithDetails): void
}>()
</script>

