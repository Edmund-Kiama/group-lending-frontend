<template>
  <section class="bg-surface rounded-xl p-6 shadow-sm border border-secondary/20">
    <h2 class="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
      <i class="pi pi-bell text-accent"></i>
      Notification Preferences
    </h2>
    
    <div class="space-y-6">
      <div class="flex items-center justify-between p-4 bg-background rounded-lg">
        <div class="flex items-center gap-3">
          <i class="pi pi-envelope text-accent text-xl"></i>
          <div>
            <p class="font-medium text-primary">Email Notifications</p>
            <p class="text-sm text-secondary">Receive notifications via email</p>
          </div>
        </div>
        <button 
          @click="toggleMainToggle('emailEnabled')"
          class="relative w-14 h-7 rounded-full transition-colors duration-300"
          :class="notificationsForm.emailEnabled ? 'bg-accent' : 'bg-secondary/30'"
          type="button"
        >
          <span 
            class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
            :class="notificationsForm.emailEnabled ? 'left-8' : 'left-1'"
          ></span>
        </button>
      </div>

      <div class="flex items-center justify-between p-4 bg-background rounded-lg">
        <div class="flex items-center gap-3">
          <i class="pi pi-mobile text-accent text-xl"></i>
          <div>
            <p class="font-medium text-primary">Push Notifications</p>
            <p class="text-sm text-secondary">Receive push notifications in browser</p>
          </div>
        </div>
        <button 
          @click="toggleMainToggle('pushEnabled')"
          class="relative w-14 h-7 rounded-full transition-colors duration-300"
          :class="notificationsForm.pushEnabled ? 'bg-accent' : 'bg-secondary/30'"
          type="button"
        >
          <span 
            class="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
            :class="notificationsForm.pushEnabled ? 'left-8' : 'left-1'"
          ></span>
        </button>
      </div>

      <hr class="border-secondary/20" />

      <div>
        <h3 class="text-lg font-medium text-primary mb-4">Notification Types</h3>
        <div class="space-y-4">
          <div v-for="group in notificationGroups" :key="group.label" class="space-y-3">
            <h4 class="text-sm font-medium text-accent uppercase tracking-wide">{{ group.label }}</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div 
                v-for="item in group.items" 
                :key="item.key"
                class="flex items-center justify-between p-3 bg-background rounded-lg"
              >
                <div class="flex items-center gap-2">
                  <i :class="item.icon" class="text-secondary"></i>
                  <span class="text-sm text-primary">{{ item.label }}</span>
                </div>
                <button 
                  @click="toggleNotification(item.key)"
                  class="relative w-12 h-6 rounded-full transition-colors duration-300"
                  :class="notificationsForm.types[item.key] ? 'bg-accent' : 'bg-secondary/30'"
                  type="button"
                >
                  <span 
                    class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
                    :class="notificationsForm.types[item.key] ? 'left-6' : 'left-0.5'"
                  ></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex gap-3">
        <button 
          @click="emit('save')"
          class="px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
        >
          <i class="pi pi-check"></i>
          Save Preferences
        </button>
        <button 
          @click="emit('enableAll')"
          class="px-6 py-3 bg-background border border-secondary/30 text-secondary rounded-lg font-medium hover:border-accent hover:text-accent transition-colors"
        >
          Enable All
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface NotificationTypes {
  [key: string]: boolean
}

interface NotificationsForm {
  emailEnabled: boolean
  pushEnabled: boolean
  types: NotificationTypes
}

interface NotificationGroup {
  label: string
  items: Array<{
    key: string
    label: string
    icon: string
  }>
}

interface Props {
  modelValue: NotificationsForm
  notificationGroups: NotificationGroup[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: NotificationsForm): void
  (e: 'save'): void
  (e: 'enableAll'): void
}>()

// Use computed with getter/setter for v-model to avoid circular reactivity
const notificationsForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const toggleMainToggle = (key: 'emailEnabled' | 'pushEnabled') => {
  notificationsForm.value = {
    ...notificationsForm.value,
    [key]: !notificationsForm.value[key]
  }
}

const toggleNotification = (key: string) => {
  notificationsForm.value = {
    ...notificationsForm.value,
    types: {
      ...notificationsForm.value.types,
      [key]: !notificationsForm.value.types[key]
    }
  }
}
</script>

