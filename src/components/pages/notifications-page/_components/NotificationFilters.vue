<template>
  <!-- Filter Tabs and Search -->
  <div>
    <!-- Filter Tabs -->
    <div class="pb-4">
      <div class="flex flex-wrap gap-2 bg-surface rounded-xl p-2 shadow-sm border border-secondary/20">
        <button
          v-for="tab in filterTabs"
          :key="tab.id"
          @click="emit('update:activeFilter', tab.id)"
          class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
          :class="activeFilter === tab.id 
            ? 'bg-accent text-primary' 
            : 'text-secondary hover:bg-background hover:text-primary'"
        >
          <i :class="[tab.icon, 'mr-2']"></i>
          {{ tab.label }}
          <span 
            v-if="tab.count > 0"
            class="ml-2 px-2 py-0.5 rounded-full text-xs"
            :class="activeFilter === tab.id ? 'bg-primary text-accent' : 'bg-secondary/20 text-secondary'"
          >
            {{ tab.count }}
          </span>
        </button>
      </div>
    </div>

    <!-- Search and Actions -->
    <div class="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
      <div class="relative flex-1 max-w-md">
        <i class="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-secondary"></i>
        <input 
          :value="searchQuery"
          @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
          type="text"
          placeholder="Search notifications..."
          class="w-full pl-12 pr-4 py-3 bg-surface border border-secondary/30 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
        />
      </div>
      <div class="flex gap-2">
        <button 
          v-if="unreadCount > 0"
          @click="emit('markAllAsRead')"
          class="px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium hover:bg-accent/20 transition-colors flex items-center gap-2"
        >
          <i class="pi pi-check-square"></i>
          Mark all as read
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface FilterTab {
  id: string
  label: string
  icon: string
  count: number
}

interface Props {
  activeFilter: string
  searchQuery: string
  filterTabs: FilterTab[]
  unreadCount: number
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:activeFilter', value: string): void
  (e: 'update:searchQuery', value: string): void
  (e: 'markAllAsRead'): void
}>()
</script>

