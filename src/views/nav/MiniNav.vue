<template>
    <div class="h-full flex justify-between items-center text-xl flex-col text-secondary bg-background">
        <div class="flex flex-col items-center justify-start gap-3 my-3">
        <div
      v-for="(item, index) in upperMenuItems"
      :key="index"
      class="flex items-center justify-start gap-5 px-4 py-2 hover:bg-primary/10 cursor-pointer transition-colors"
      :class="route.path === item.route ? 'bg-accent/80 text-primary' : ''"
      @click="router.push(item.route)"
    >
      <i :class="['pi', item.icon,item.textColor, 'transition-colors', 'duration-300']"></i>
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
      <i :class="['pi', item.icon,item.textColor, 'transition-colors', 'duration-300']"></i>
    </div>
</div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';


const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()


const logout = () => {
    authStore.logout()
    router.push('/login')
}



const upperMenuItems = computed(() =>[
{
    icon: 'pi-comment',
    route: '/',
    textColor: ''
  },
  {
    icon: 'pi-calendar-clock',
    route: '/meetings',
    textColor: ''
  },
  {
    icon: 'pi-user-plus',
    route: '/invites',
    textColor: ''
  },
  {
    icon: 'pi-check-square',
    route: '/elections',
    textColor: ''
  },

])

const lowerMenuItems = computed(() =>[
  {
    icon: 'pi-bell',
   route: '/notifications',
    textColor: ''
  },
  {
    icon: 'pi-cog',
    route:'/profile/settings',
    textColor: ''
  },
  {
    icon: 'pi-user',
    route: '/profile',
    textColor: ''
  },

])
    
</script>