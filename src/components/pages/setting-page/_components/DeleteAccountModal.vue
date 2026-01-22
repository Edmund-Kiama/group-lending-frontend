<template>
  <div v-if="show" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div class="bg-surface rounded-xl p-6 max-w-md w-full mx-4 shadow-xl border border-destructive/20">
      <div class="flex items-center gap-3 text-destructive mb-4">
        <i class="pi pi-exclamation-triangle text-2xl"></i>
        <h3 class="text-xl font-semibold">Delete Account?</h3>
      </div>
      <p class="text-secondary mb-6">
        This action is permanent and cannot be undone. All your groups, messages, and data will be permanently deleted.
      </p>
      <div class="space-y-3">
        <div>
          <label class="block text-sm font-medium text-primary mb-2">Type "DELETE" to confirm</label>
          <input 
            :value="confirmation"
            @input="emit('update:confirmation', ($event.target as HTMLInputElement).value)"
            type="text"
            class="w-full px-4 py-3 bg-background border border-secondary/30 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-destructive/50 focus:border-destructive"
            placeholder="DELETE"
          />
        </div>
      </div>
      <div class="flex gap-3 mt-6">
        <button 
          @click="emit('cancel')"
          class="flex-1 px-6 py-3 bg-background border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors"
        >
          Cancel
        </button>
        <button 
          @click="emit('confirm')"
          :disabled="confirmation !== 'DELETE'"
          class="flex-1 px-6 py-3 bg-destructive text-white rounded-lg font-medium hover:bg-destructive/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Delete Account
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  show: boolean
  confirmation: string
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:confirmation', value: string): void
  (e: 'cancel'): void
  (e: 'confirm'): void
}>()
</script>

