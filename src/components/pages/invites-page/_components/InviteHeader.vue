<template>
  <div class="px-6 py-5 border-b border-secondary/20 bg-surface shrink-0">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-primary flex items-center gap-3">
          <i class="pi pi-envelope text-accent"></i>
          Invites
        </h1>
        <p class="text-secondary mt-1">Manage your group invitations</p>
      </div>

      <!-- Stats Cards -->
      <div class="hidden md:flex items-center gap-4">
        <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
          <p class="text-sm text-secondary">Incoming</p>
          <p class="text-xl font-bold text-primary">{{ incomingCount }}</p>
        </div>
        <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
          <p class="text-sm text-secondary">Outgoing</p>
          <p class="text-xl font-bold text-primary">{{ outgoingCount }}</p>
        </div>
        <div class="bg-background/50 rounded-xl px-4 py-2 border border-secondary/20">
          <p class="text-sm text-secondary">Pending</p>
          <p class="text-xl font-bold text-yellow-500">{{ pendingCount }}</p>
        </div>
      </div>

      <!-- Create Invite Button -->
     
    </div>
  </div>
</template>

<script setup lang="ts">

interface Props {
  pendingCount: number
  incomingCount: number
  outgoingCount: number
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

</script>

