<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
      <i class="pi pi-user-plus text-accent"></i>
      Invites
    </h2>
    <div class="space-y-3">
      <div class="flex items-center justify-between p-3 bg-background rounded-lg">
        <span class="text-secondary flex items-center gap-2">
          <i class="pi pi-send"></i>
          Sent
        </span>
        <span class="font-bold text-primary">{{ sent }}</span>
      </div>
      <div class="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
        <span class="text-green-600 dark:text-green-400 flex items-center gap-2">
          <i class="pi pi-check-circle"></i>
          Accepted
        </span>
        <span class="font-bold text-green-600 dark:text-green-400">{{ accepted }}</span>
      </div>
      <div class="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
        <span class="text-red-600 dark:text-red-400 flex items-center gap-2">
          <i class="pi pi-times-circle"></i>
          Declined
        </span>
        <span class="font-bold text-red-600 dark:text-red-400">{{ declined }}</span>
      </div>
      <div class="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
        <span class="text-yellow-600 dark:text-yellow-400 flex items-center gap-2">
          <i class="pi pi-clock"></i>
          Pending
        </span>
        <span class="font-bold text-yellow-600 dark:text-yellow-400">{{ pending }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  sent: number
  accepted: number
  declined: number
  pending: number
}

defineProps<Props>()
</script>

