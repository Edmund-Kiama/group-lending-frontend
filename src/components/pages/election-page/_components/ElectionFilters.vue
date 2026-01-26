<template>
  <div class="space-y-4">
    <!-- Filter Tabs -->
    <div class="flex flex-wrap gap-2 bg-surface rounded-xl p-2 shadow-sm border border-secondary/20">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="$emit('update:activeFilter', tab.id)"
        class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2"
        :class="activeFilter === tab.id 
          ? 'bg-accent text-primary shadow-sm' 
          : 'text-secondary hover:bg-background hover:text-primary'"
      >
        <i :class="[tab.icon, 'text-base']"></i>
        <span>{{ tab.label }}</span>
        <!-- <span 
          v-if="tab.count !== undefined && tab.count > 0"
          class="px-2 py-0.5 rounded-full text-xs"
          :class="activeFilter === tab.id ? 'bg-primary/10 text-primary' : 'bg-secondary/20 text-secondary'"
        >
          {{ tab.count }}
        </span> -->
        <span
    class="ml-2 w-6 h-5 flex items-center justify-center rounded-full text-xs"
    :class="activeFilter === tab.id 
      ? 'bg-primary text-accent' 
      : 'bg-secondary/20 text-secondary'"
  >
    <template  v-if="loading">
      <i class="pi pi-spin pi-spinner text-[10px]"></i>
    </template>
    <template v-else>
      {{ tab.count }}
    </template>
  </span>
      </button>
    </div>

    <!-- Search and Actions Row -->
    <div class="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
      <!-- Search Input -->
      <div class="relative flex-1 max-w-md">
        <i class="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-secondary"></i>
        <input 
          :value="searchQuery"
          @input="$emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
          type="text"
          :placeholder="searchPlaceholder"
          class="w-full pl-12 pr-4 py-3 bg-surface border border-secondary/30 rounded-xl text-primary placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all duration-200"
        />
        <!-- Clear Search Button -->
        <button
          v-if="searchQuery"
          @click="$emit('update:searchQuery', '')"
          class="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
        >
          <i class="pi pi-times-circle"></i>
        </button>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-2">
        <!-- Create Election Button -->
        <button
          v-if="showCreateButton"
          @click="$emit('create-election')"
          class="px-4 py-3 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
        >
          <i class="pi pi-plus-circle text-lg"></i>
          <span>New Election</span>
        </button>

        <!-- View Toggle -->
        <div v-if="showViewToggle" class="flex bg-surface border border-secondary/30 rounded-xl overflow-hidden">
          <button
            @click="$emit('update:view', 'list')"
            class="px-3 py-3 transition-colors"
            :class="view === 'list' ? 'bg-accent/10 text-accent' : 'text-secondary hover:text-primary'"
            title="List View"
          >
            <i class="pi pi-list"></i>
          </button>
          <button
            @click="$emit('update:view', 'grid')"
            class="px-3 py-3 transition-colors"
            :class="view === 'grid' ? 'bg-accent/10 text-accent' : 'text-secondary hover:text-primary'"
            title="Grid View"
          >
            <i class="pi pi-th-large"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Active Filters Display -->
    <div v-if="hasActiveFilters" class="flex flex-wrap gap-2 items-center">
      <span class="text-sm text-secondary">Active filters:</span>
      
      <span 
        v-if="activeFilter !== 'all'"
        class="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-full text-sm"
      >
        {{ getFilterLabel(activeFilter) }}
        <button @click="$emit('update:activeFilter', 'all')" class="hover:text-accent/80">
          <i class="pi pi-times text-xs"></i>
        </button>
      </span>

      <span 
        v-if="searchQuery"
        class="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-full text-sm"
      >
        "{{ searchQuery }}"
        <button @click="$emit('update:searchQuery', '')" class="hover:text-accent/80">
          <i class="pi pi-times text-xs"></i>
        </button>
      </span>

      <button 
        @click="$emit('clear-filters')"
        class="text-sm text-secondary hover:text-primary underline"
      >
        Clear all
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Tab {
  id: string
  label: string
  icon: string
  count?: number
}

interface Props {
  tabs: Tab[]
  loading:any
  activeFilter: string
  searchQuery: string
  searchPlaceholder?: string
  showCreateButton?: boolean
  showViewToggle?: boolean
  view?: 'list' | 'grid'
}

const props = withDefaults(defineProps<Props>(), {
  searchPlaceholder: 'Search elections...',
  showCreateButton: true,
  showViewToggle: false,
  view: 'list'
})

defineEmits<{
  (e: 'update:activeFilter', value: string): void
  (e: 'update:searchQuery', value: string): void
  (e: 'update:view', value: 'list' | 'grid'): void
  (e: 'create-election'): void
  (e: 'clear-filters'): void
}>()

const hasActiveFilters = computed(() => {
  return props.activeFilter !== 'all' || props.searchQuery !== ''
})

const getFilterLabel = (filterId: string): string => {
  const tab = props.tabs.find(t => t.id === filterId)
  return tab?.label || filterId
}
</script>

