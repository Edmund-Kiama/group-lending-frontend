<template>
  <div
    class="h-full flex justify-between items-center text-xl flex-col text-secondary bg-background"
  >
    <div class="flex flex-col items-center justify-start gap-3 my-3">
      <div
        v-for="(item, index) in upperMenuItems"
        :key="index"
        class="flex items-center justify-start gap-5 px-4 py-2 hover:bg-primary/10 cursor-pointer transition-colors"
        :class="route.path === item.route ? 'bg-accent/80 text-primary' : ''"
        @click="router.push(item.route)"
      >
        <i
          :class="['pi', item.icon, item.textColor, 'transition-colors', 'duration-300']"
          :title="item.title"
        ></i>
      </div>
    </div>
    <div class="flex flex-col items-center justify-start gap-3 my-3">
      <div
        v-for="(item, index) in lowerMenuItems"
        :key="index"
        class="px-4 py-2 hover:bg-primary/10 cursor-pointer transition-colors"
        :class="route.path === item.route ? 'bg-accent/80 text-primary' : ''"
        @click="router.push(item.route)"
      >
        <i
          :class="['pi', item.icon, item.textColor, 'transition-colors', 'duration-300']"
          :title="item.title"
        ></i>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const logout = () => {
  authStore.logout()
  router.push('/login')
}

const upperMenuItems = computed(() => [
  {
    icon: 'pi-comment',
    title: 'Chats',
    route: '/',
    textColor: '',
  },
  {
    icon: 'pi-calendar-clock',
    title: 'Meetings',
    route: '/meetings',
    textColor: '',
  },
  {
    title: 'Invites',
    icon: 'pi-user-plus',
    route: '/invites',
    textColor: '',
  },
  {
    icon: 'pi-check-square',
    title: 'Elections',
    route: '/elections',
    textColor: '',
  },
])

const lowerMenuItems = computed(() => [
  {
    icon: 'pi-bell',
    title: 'Notifications',
    route: '/notifications',
    textColor: '',
  },
  {
    icon: 'pi-cog',
    title: 'Settings',
    route: '/profile/settings',
    textColor: '',
  },
  {
    icon: 'pi-user',
    title: 'Profile',
    route: '/profile',
    textColor: '',
  },
])
</script>
