<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
      <i class="pi pi-file-edit text-accent"></i>
      Account Information
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="flex items-center justify-between p-3 bg-background rounded-lg">
        <span class="text-secondary flex items-center gap-2">
          <i class="pi pi-user"></i>
          Full Name
        </span>
        <span class="font-medium text-primary">{{ user.name }}</span>
      </div>
      <div class="flex items-center justify-between p-3 bg-background rounded-lg">
        <span class="text-secondary flex items-center gap-2">
          <i class="pi pi-envelope"></i>
          Email Address
        </span>
        <span class="font-medium text-primary">{{ user.email }}</span>
      </div>
      <div class="flex items-center justify-between p-3 bg-background rounded-lg">
        <span class="text-secondary flex items-center gap-2">
          <i class="pi pi-phone"></i>
          Phone
        </span>
        <span class="font-medium text-primary">{{ user.phone || 'Not provided' }}</span>
      </div>
      <div class="flex items-center justify-between p-3 bg-background rounded-lg">
        <span class="text-secondary flex items-center gap-2">
          <i class="pi pi-shield"></i>
          Role
        </span>
        <span 
          class="px-3 py-1 rounded-full text-sm font-medium capitalize"
          :class="roleBadgeClass"
        >
          {{ user.role }}
        </span>
      </div>
      <div class="flex items-center justify-between p-3 bg-background rounded-lg">
        <span class="text-secondary flex items-center gap-2">
          <i class="pi pi-clock"></i>
          Last Active
        </span>
        <span class="font-medium text-primary">{{ lastActive }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { User } from '../../../../lib/typings/index.typings'

interface Props {
  user: User
  lastActive?: string
}

const props = withDefaults(defineProps<Props>(), {
  lastActive: 'Just now'
})

const roleBadgeClass = computed(() => {
  switch (props.user.role) {
    case 'admin': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
    default: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  }
})
</script>

