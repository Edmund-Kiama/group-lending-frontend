<template>
  <nav class="bg-surface rounded-xl p-4 shadow-sm border border-secondary/20 sticky top-4">
    <ul class="space-y-2">
      <li v-for="item in navItems" :key="item.id">
        <button
          @click="emit('update:activeSection', item.id)"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200"
          :class="activeSection === item.id 
            ? 'bg-accent/10 text-accent font-medium' 
            : 'text-secondary hover:bg-background hover:text-primary'"
        >
          <i :class="[item.icon, 'text-lg']"></i>
          <span>{{ item.label }}</span>
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
interface NavItem {
  id: string
  label: string
  icon: string
}

interface Props {
  activeSection: string
  navItems: NavItem[]
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:activeSection', value: string): void
}>()
</script>

