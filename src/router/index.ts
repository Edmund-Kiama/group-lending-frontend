import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/signup',
    name: 'Signup',
    component: () => import('../views/Signup.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/reset-password',
    name: 'ResetPassword',
    component: () => import('../views/ResetPassword.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/',
    name: 'Chat',
    component: () => import('../components/pages/main/Chat.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/meetings',
    name: 'Meetings',
    component: () => import('../components/pages/main/Chat.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/invites',
    name: 'Invites',
    component: () => import('../components/pages/main/Chat.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/elections',
    name: 'Elections',
    component: () => import('../components/pages/main/Chat.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/notifications',
    name: 'Notifications',
    component: () => import('../components/pages/notifications/Notifications.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/profile',
    name: 'Profile',
    meta: { requiresAuth: false },
    children: [
      {
        path: '',
        name: 'profile.home',
        component: () => import('../components/pages/profile/Profile.page.vue'),
      },
      {
        path: 'settings', // /profile/settings
        name: 'profile.settings',
        component: () => import('../components/pages/profile/Settings.page.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard for protected routes
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else if (
    (to.path === '/login' || to.path === '/signup' || to.path === '/reset-password') &&
    isAuthenticated
  ) {
    next('/')
  } else {
    next()
  }
})

export default router
