<template>
  <div class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
      <i class="pi pi-user text-accent"></i>
      About
    </h2>
    <p class="text-secondary leading-relaxed">
      {{ content }}
    </p>
    <div class="mt-4 flex flex-wrap gap-2">
      <slot name="badges"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  content?: string
}

withDefaults(defineProps<Props>(), {
  content: 'Welcome to your profile! This is where you can view and manage your account information. Stay connected with your groups, participate in elections, and engage with your community.'
})
</script>

