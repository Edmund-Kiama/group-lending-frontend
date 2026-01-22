<template>
  <div class="flex gap-3">
    <!-- Accept Button -->
    <button
      v-if="currentResponse !== 'accepted'"
      @click="$emit('respond', 'accepted')"
      class="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-green-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
      :disabled="loading || disableActions"
    >
      <i v-if="loading" class="pi pi-spin pi-spinner"></i>
      <template v-else>
        <i class="pi pi-check-circle text-lg"></i>
        <span>Accept</span>
      </template>
    </button>

    <!-- Decline Button -->
    <button
      v-if="currentResponse !== 'declined'"
      @click="$emit('respond', 'declined')"
      class="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-red-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
      :disabled="loading || disableActions"
    >
      <i v-if="loading" class="pi pi-spin pi-spinner"></i>
      <template v-else>
        <i class="pi pi-times-circle text-lg"></i>
        <span>Decline</span>
      </template>
    </button>

    <!-- Already Responded Badge -->
    <div
      v-if="currentResponse === 'accepted' || currentResponse === 'declined'"
      class="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-200"
      :class="currentResponse === 'accepted' 
        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'"
    >
      <i :class="currentResponse === 'accepted' ? 'pi pi-check-circle' : 'pi pi-times-circle'" class="text-lg"></i>
      <span>{{ currentResponse === 'accepted' ? 'You Accepted' : 'You Declined' }}</span>
      <button
        v-if="allowChangeResponse"
        @click="$emit('change-response')"
        class="ml-2 text-xs underline hover:no-underline"
      >
        Change
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  currentResponse?: 'pending' | 'accepted' | 'declined' | null
  loading?: boolean
  disableActions?: boolean
  allowChangeResponse?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  currentResponse: null,
  loading: false,
  disableActions: false,
  allowChangeResponse: true
})

defineEmits<{
  (e: 'respond', status: 'accepted' | 'declined'): void
  (e: 'change-response'): void
}>()
</script>

