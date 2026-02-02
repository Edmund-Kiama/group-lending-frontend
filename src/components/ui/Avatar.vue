<template>
  <div :class="containerClasses">
    <!-- Image Avatar -->
    <img
      v-if="avatarUrl"
      :src="avatarUrl"
      :alt="alt"
      :class="imageClasses"
    />
    
    <!-- Fallback with Initials -->
    <div v-else :class="fallbackClasses">
      {{ initials }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  avatar?: string | null
  name?: string
  alt?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl'
  shape?: 'circle' | 'square'
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  name: 'User',
  alt: 'Avatar',
  size: 'md',
  shape: 'circle',
  class: ''
})

// Compute avatar URL with proper handling for relative paths
const avatarUrl = computed(() => {
  if (!props.avatar) {
    return null
  }
  
  // Handle relative paths (uploaded avatars)
  if (props.avatar.startsWith('/') || !props.avatar.startsWith('http')) {
    return `${import.meta.env.VITE_API_BASE_URL}${props.avatar}`
  }
  
  return props.avatar
})

// Generate initials from name
const initials = computed(() => {
  if (!props.name) return '??'
  const parts = props.name.trim().split(' ')
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
})

// Size mappings
const sizeClasses = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
  xxl: 'w-20 h-20 text-2xl',
  xxxl: 'w-40 h-40 md:w-48 md:h-48 text-3xl'
}

// Shape mappings
const shapeClasses = {
  circle: 'rounded-full',
  square: 'rounded-lg'
}

// Container classes
const containerClasses = computed(() => {
  const base = 'relative shrink-0 overflow-hidden bg-accent/20'
  const size = sizeClasses[props.size]
  const shape = shapeClasses[props.shape]
  const custom = props.class
  
  return [base, size, shape, custom].filter(Boolean).join(' ')
})

// Image classes
const imageClasses = computed(() => {
  const size = sizeClasses[props.size]
  return [size, 'object-cover', 'w-full', 'h-full'].filter(Boolean).join(' ')
})

// Fallback classes (for initials display)
const fallbackClasses = computed(() => {
  const size = sizeClasses[props.size]
  const shape = shapeClasses[props.shape]
  return [
    size,
    shape,
    'flex',
    'items-center',
    'justify-center',
    'font-medium',
    'text-accent',
    'bg-accent/20'
  ].filter(Boolean).join(' ')
})
</script>

