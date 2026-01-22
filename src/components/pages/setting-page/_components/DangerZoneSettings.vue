<template>
  <section class="bg-surface rounded-xl p-6 shadow-sm border border-destructive/20">
    <h2 class="text-xl font-semibold text-destructive/80 mb-6 flex items-center gap-2">
      <i class="pi pi-exclamation-triangle"></i>
      Danger Zone
    </h2>
    
    <div class="space-y-6">
      <div class="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
        <h4 class="font-medium text-red-700 dark:text-red-400 mb-2">Delete Account</h4>
        <p class="text-sm text-red-600 dark:text-red-300">
          Once you delete your account, there is no going back. Please be certain.
        </p>
      </div>

      <div class="flex items-center justify-between p-4 bg-background rounded-lg">
        <div>
          <p class="font-medium text-primary">Delete my account</p>
          <p class="text-sm text-secondary">This will permanently remove all your data</p>
        </div>
        <button 
          @click="emit('openDeleteModal')"
          class="px-6 py-3 border border-destructive text-destructive/80 rounded-lg font-medium hover:bg-destructive hover:text-white transition-colors flex items-center gap-2"
        >
          <i class="pi pi-trash"></i>
          Delete Account
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'openDeleteModal'): void
}>()
</script>

